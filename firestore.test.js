const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require("@firebase/rules-unit-testing");
const { test, before, after, beforeEach } = require("node:test");
const fs = require("node:fs");

let testEnv;
const PROJECT_ID = process.env.GCP_PROJECT || "demo-no-project";
const ADMIN_UID = "admin_bakhtawar";
const STUDENT_ALICE_UID = "student_alice";
const STUDENT_BOB_UID = "student_bob";

const ADMIN_TOKEN = {
  email: "khanbakhtawar508@gmail.com",
  email_verified: true,
};
const SPOOFED_ADMIN_TOKEN = {
  email: "khanbakhtawar508@gmail.com",
  email_verified: false,
};
const STUDENT_TOKEN = {
  email: "student@example.com",
  email_verified: true,
};

const [emulatorHost, emulatorPortStr] = (
  process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8085"
).split(":");
const emulatorPort = parseInt(emulatorPortStr, 10);

before(async () => {
  const rules = fs.readFileSync("./firestore.rules", "utf8");
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules,
      host: emulatorHost,
      port: emulatorPort,
    },
  });
});

after(async () => {
  if (testEnv) {
    await testEnv.cleanup();
  }
});

beforeEach(async () => {
  if (testEnv) {
    await testEnv.clearFirestore();
  }
});

test("Unauthenticated user: denied across all collections", async () => {
  const unauthDb = testEnv.unauthenticatedContext().firestore();
  await assertFails(
    unauthDb.collection("study_materials").where("published", "==", true).get()
  );
  await assertFails(
    unauthDb.collection("announcements").where("published", "==", true).get()
  );
  await assertFails(
    unauthDb.collection("tutorials").where("published", "==", true).get()
  );
  await assertFails(
    unauthDb.collection("users").doc(STUDENT_ALICE_UID).collection("bookmarks").get()
  );
});

test("Email spoofing test: unverified admin email is rejected", async () => {
  const spoofDb = testEnv.authenticatedContext("spoof_uid", SPOOFED_ADMIN_TOKEN).firestore();
  const now = new Date(Date.now() - 1000);
  await assertFails(
    spoofDb.collection("study_materials").doc("mat_1").set({
      section: "PAST_PAPER",
      className: "10th",
      subject: "Physics",
      examYear: "2025",
      title: "10th Physics Past Paper 2025",
      fileName: "physics_10_2025.pdf",
      pdfUrl: "https://web.bisemdn.edu.pk/paper.pdf",
      localFileName: "",
      fileSizeLabel: "1.2 MB",
      published: true,
      uploadedByUid: "spoof_uid",
      createdAt: now,
      updatedAt: now,
    })
  );
});

test("Admin CRUD and student published query alignment on study_materials", async () => {
  const adminDb = testEnv.authenticatedContext(ADMIN_UID, ADMIN_TOKEN).firestore();
  const studentDb = testEnv.authenticatedContext(STUDENT_ALICE_UID, STUDENT_TOKEN).firestore();
  const created = new Date(Date.now() - 5000);

  // Admin creates published study material (no @DocumentId `id` field)
  await assertSucceeds(
    adminDb.collection("study_materials").doc("pp_10_phy_2025").set({
      section: "PAST_PAPER",
      className: "10th",
      subject: "Physics",
      examYear: "2025",
      title: "Physics 10th Annual Paper 2025",
      fileName: "physics_10_2025.pdf",
      pdfUrl: "https://web.bisemdn.edu.pk/physics_2025.pdf",
      localFileName: "",
      fileSizeLabel: "1.1 MB",
      published: true,
      uploadedByUid: ADMIN_UID,
      createdAt: created,
      updatedAt: created,
    })
  );

  // Admin creates unpublished draft
  await assertSucceeds(
    adminDb.collection("study_materials").doc("pp_10_draft").set({
      section: "PAST_PAPER",
      className: "10th",
      subject: "Chemistry",
      examYear: "2025",
      title: "Chemistry Draft",
      fileName: "chem_draft.pdf",
      pdfUrl: "",
      localFileName: "",
      fileSizeLabel: "Draft",
      published: false,
      uploadedByUid: ADMIN_UID,
      createdAt: created,
      updatedAt: created,
    })
  );

  // Student aligned query (published == true) succeeds
  await assertSucceeds(
    studentDb.collection("study_materials").where("published", "==", true).get()
  );

  // Unfiltered query by student fails (cannot read unpublished items)
  await assertFails(studentDb.collection("study_materials").get());

  // Student cannot create, update, or delete
  await assertFails(
    studentDb.collection("study_materials").doc("pp_10_phy_2025").update({
      title: "Hijacked",
      updatedAt: new Date(Date.now() - 1000),
    })
  );
  await assertFails(
    studentDb.collection("study_materials").doc("pp_10_phy_2025").delete()
  );

  // Admin partial update preserves createdAt and uploadedByUid
  await assertSucceeds(
    adminDb.collection("study_materials").doc("pp_10_phy_2025").update({
      title: "Physics 10th Official Paper 2025",
      updatedAt: new Date(Date.now() - 1000),
    })
  );

  // Reject ghost field on create
  await assertFails(
    adminDb.collection("study_materials").doc("pp_ghost").set({
      id: "pp_ghost",
      section: "PAST_PAPER",
      className: "9th",
      subject: "English",
      examYear: "2025",
      title: "Ghost Field Test",
      fileName: "eng.pdf",
      pdfUrl: "",
      localFileName: "",
      fileSizeLabel: "1 MB",
      published: true,
      uploadedByUid: ADMIN_UID,
      createdAt: created,
      updatedAt: created,
    })
  );

  // Admin delete succeeds
  await assertSucceeds(
    adminDb.collection("study_materials").doc("pp_10_draft").delete()
  );
});

test("Admin manages announcements, tutorials, and academic_config; students read published only", async () => {
  const adminDb = testEnv.authenticatedContext(ADMIN_UID, ADMIN_TOKEN).firestore();
  const studentDb = testEnv.authenticatedContext(STUDENT_ALICE_UID, STUDENT_TOKEN).firestore();
  const now = new Date(Date.now() - 2000);

  await assertSucceeds(
    adminDb.collection("announcements").doc("ann_1").set({
      kind: "NOTIFICATION",
      category: "Date Sheets",
      title: "Annual Exam Date Sheet",
      summary: "Published on BISE Mardan official site.",
      targetUrl: "https://web.bisemdn.edu.pk/",
      published: true,
      urgent: true,
      uploadedByUid: ADMIN_UID,
      createdAt: now,
      updatedAt: now,
    })
  );

  await assertSucceeds(
    adminDb.collection("tutorials").doc("tut_1").set({
      category: "Roll Number Slips",
      title: "How to Download Roll No Slip",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      videoId: "dQw4w9WgXcQ",
      durationLabel: "04:12",
      published: true,
      uploadedByUid: ADMIN_UID,
      createdAt: now,
      updatedAt: now,
    })
  );

  await assertSucceeds(
    adminDb.collection("academic_config").doc("cfg_2025").set({
      configType: "YEAR",
      name: "2025",
      className: "",
      published: true,
      uploadedByUid: ADMIN_UID,
      createdAt: now,
      updatedAt: now,
    })
  );

  await assertSucceeds(
    studentDb.collection("announcements").where("published", "==", true).get()
  );
  await assertSucceeds(
    studentDb.collection("tutorials").where("published", "==", true).get()
  );
  await assertSucceeds(
    studentDb.collection("academic_config").where("published", "==", true).get()
  );

  await assertFails(studentDb.collection("announcements").get());
  await assertFails(studentDb.collection("tutorials").get());
  await assertFails(studentDb.collection("academic_config").get());
});

test("User-scoped bookmarks and backups isolate Alice from Bob", async () => {
  const aliceDb = testEnv.authenticatedContext(STUDENT_ALICE_UID, STUDENT_TOKEN).firestore();
  const bobDb = testEnv.authenticatedContext(STUDENT_BOB_UID, STUDENT_TOKEN).firestore();
  const now = new Date(Date.now() - 1500);

  await assertSucceeds(
    aliceDb.collection("users").doc(STUDENT_ALICE_UID).collection("bookmarks").doc("bm_1").set({
      materialId: "pp_10_phy_2025",
      title: "Physics 10th Paper",
      section: "PAST_PAPER",
      className: "10th",
      pdfUrl: "https://web.bisemdn.edu.pk/physics.pdf",
      createdAt: now,
    })
  );

  await assertSucceeds(
    aliceDb.collection("users").doc(STUDENT_ALICE_UID).collection("backups").doc("bk_1").set({
      fileName: "bise_backup_2026.json",
      totalDocuments: 12,
      pastPapersCount: 5,
      booksCount: 4,
      syllabusCount: 3,
      status: "SUCCESS",
      sizeBytes: 4096,
      createdAt: now,
    })
  );

  // Alice reads her own subcollections
  await assertSucceeds(
    aliceDb.collection("users").doc(STUDENT_ALICE_UID).collection("bookmarks").get()
  );
  await assertSucceeds(
    aliceDb.collection("users").doc(STUDENT_ALICE_UID).collection("backups").get()
  );

  // Bob cannot read or write Alice's bookmarks or backups
  await assertFails(
    bobDb.collection("users").doc(STUDENT_ALICE_UID).collection("bookmarks").get()
  );
  await assertFails(
    bobDb.collection("users").doc(STUDENT_ALICE_UID).collection("backups").get()
  );
  await assertFails(
    bobDb.collection("users").doc(STUDENT_ALICE_UID).collection("bookmarks").doc("bm_2").set({
      materialId: "x",
      title: "x",
      section: "PAST_PAPER",
      className: "9th",
      pdfUrl: "",
      createdAt: now,
    })
  );
});

test("Self-assigned admin escalation is blocked", async () => {
  const studentDb = testEnv.authenticatedContext(STUDENT_ALICE_UID, STUDENT_TOKEN).firestore();
  await assertFails(
    studentDb.collection("admins").doc(STUDENT_ALICE_UID).set({
      uid: STUDENT_ALICE_UID,
      email: "student@example.com",
      role: "ADMIN",
      createdAt: new Date(Date.now() - 1000),
    })
  );
});
