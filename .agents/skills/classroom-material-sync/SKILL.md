---
name: classroom-material-sync
description: Use when designing, implementing, debugging, reviewing, or testing a Flutter/Dart student app that reads Google Classroom courses and posts, downloads or exports Google Drive attachments, and saves them into an offline-first local library. Covers student OAuth scopes, account-bound foreground/background authorization, Classroom pagination, Drive file handling, version preservation, durable sync state, cancellation, Android background execution, SQLite/file recovery, and end-to-end verification. Do not use for teacher/admin Classroom management, grading, submitting assignments, generic Google Sign-In, or unrelated Flutter features.
compatibility: Flutter/Dart projects. Android-first for persistent background sync. Requires access to the repository, terminal, current official Google/Android/package documentation, tests, and preferably an Android emulator or device.
metadata:
  category: integrations
  focus: Google Classroom to offline student library
  platforms: Android-first; iOS requires a separate background-execution design
---

# Classroom Material Sync

## Mission

Build a reliable, student-controlled pipeline that reads the student's permitted Google Classroom content, resolves its attachments through Google Drive, and saves supported files into the app's existing local library without losing prior work.

The goal is not merely to make API requests succeed. The goal is to preserve correct behavior across account changes, missing permissions, partial API results, duplicate attachments, changed remote files, interrupted downloads, worker termination, app restarts, local database migrations, and recovery actions.

Treat the following as separate operations:

1. **Discover** courses and published Classroom posts.
2. **Inventory** the posts and their attachment occurrences.
3. **Resolve** each attachment into a downloadable file, an external resource, or a clear unsupported/unavailable state.
4. **Review** what will be saved and where, when the product requires user approval.
5. **Transfer** bytes or export a Google Workspace document.
6. **Validate** the downloaded artifact.
7. **Commit** the artifact into the local library while preserving existing material and annotations.
8. **Reconcile** later changes without silently overwriting the student's saved copy.

A completed API call is not a completed sync. A completed download is not a committed library item. A passing unit-test suite is not proof that Google authorization or real device background execution works.

## 1. When to use this skill

Activate this skill for requests such as:

- Add Google Classroom course discovery to a Flutter student app.
- Import Classroom assignments, classwork materials, announcements, or their attachments.
- Download Google Drive attachments into an offline library.
- Export Google Docs, Slides, or Sheets into locally readable formats.
- Add automatic or background course synchronisation.
- Diagnose duplicate downloads, changed files, stale accounts, OAuth failures, missing files, interrupted jobs, or incorrect sync status.
- Review an existing Classroom integration for data loss, authorization, privacy, or reliability risks.
- Migrate a Classroom integration across `google_sign_in`, `workmanager`, Flutter, Android, or Google API versions.

Do not activate it for teacher-facing course creation, roster administration, grading, editing coursework, submitting assignments, or general-purpose Drive management. Those have different permission and product requirements. Do not quietly expand a read-only student integration into a write-capable integration.

## 2. Non-negotiable rules

1. **Student data is user data.** Do not send file contents, assignment text, grades, student names, course rosters, access tokens, or account identifiers to analytics, logs, crash reports, an LLM, or a developer server unless the product explicitly requires it, the user has been informed, and the data flow has been reviewed.
2. **Read-only by default.** Request only the Classroom and Drive scopes needed for the feature. Never add a write scope to make a read failure disappear.
3. **An account ID is not an access token.** A stored email or Google user ID can label which account owns local data; it cannot authorize a request or prove that a background token belongs to that account.
4. **Never assume headless authentication works.** Test the exact installed sign-in plugin, platform implementation, OS version, and worker entry point. A UI sign-in method that opens an Activity or requires user interaction is not a background authentication strategy.
5. **Never infer a complete remote inventory from a partial response.** Follow every `nextPageToken`; only reconcile membership/deletions after the entire required enumeration succeeds.
6. **Never treat every Classroom attachment as a downloadable file.** Drive files, links, YouTube videos, Forms, and unsupported resources have different behavior. Preserve their identity and present an honest action/state.
7. **Never download a Google Workspace-native document with the binary-file endpoint.** Use the documented export flow and a supported export MIME type.
8. **Never compare a Google Workspace export's byte count to the source document's Drive `size`.** The exported PDF/DOCX/PPTX is a different representation. Validate it using its own streamed byte count, checksum, file signature, and configured output limit.
9. **Never hold a SQLite transaction open during network I/O or a large file transfer.** Stage first; commit local metadata in a short transaction.
10. **Never overwrite a student's existing saved file just because the remote file changed.** Show a changed snapshot and preserve prior local versions, bookmarks, notes, and references unless the user explicitly chooses a destructive replacement.
11. **Never delete local material merely because the remote item disappeared, became inaccessible, or returned one 404.** Keep the local copy and report the remote state as uncertain/unavailable unless the API provides a verified deletion signal.
12. **Every worker must tolerate duplicate execution, cancellation, timeout, process death, and retry.** Use durable checkpoints and ownership checks; in-memory flags alone are insufficient.
13. **Do not claim verification you did not perform.** Label mocked API behavior, local database tests, emulator behavior, live-account behavior, and production behavior separately.
14. **Verify current external facts.** Before using a Google endpoint, OAuth scope, package API, export format, Android execution mode, or quota assumption, check the current official documentation and the installed dependency version. Do not copy old snippets blindly.
15. **Make the smallest change that closes the observed failure.** Do not replace the app architecture or add a framework merely because this skill describes one possible architecture.

## 3. Start with repository reconnaissance

Before proposing implementation details, establish what the app actually does.

### 3.1 Protect the working tree

Inspect and report:

- Current directory and repository root.
- Git branch, `git status`, staged changes, and existing diff.
- Applicable `AGENTS.md`, project instructions, and existing skills.
- Existing uncommitted work that must not be overwritten.

Do not reset, stash, reformat, or clean unrelated user changes.

### 3.2 Read the actual architecture

Inspect at minimum:

- `pubspec.yaml`, lockfile, Flutter/Dart version and installed package versions.
- App entry point and dependency/bootstrap initialization.
- Google Sign-In setup, OAuth client IDs, enabled Google APIs, scopes, consent configuration, and account state storage.
- Classroom API client/gateway and Drive API client/gateway.
- Course, post, attachment, remote-file and local-material models.
- SQLite schema, migrations, repositories, transactions, indexes and file storage paths.
- Import pipeline, file validation, hashing, duplicate detection and version handling.
- Background worker entry point, scheduler, constraints, retry policy and cancellation path.
- UI states for connect, course selection, review, progress, partial failure, retry, activity/history, disconnect and account switching.
- Existing unit, integration, widget, migration and device tests.

Useful commands, adjusted to the repository:

```bash
flutter --version
flutter doctor -v
flutter pub deps
flutter analyze
flutter test
```

Use `rg`/IDE search to trace the exact call sites. Follow important data from API response → normalized model → local persistence → file path → UI. Do not assume that a class named `Repository`, `Service`, `Worker`, or `Gateway` actually owns that responsibility; verify its callers and side effects.

### 3.3 Build a current-state map

Write a short map before editing:

```text
Connect UI
  -> Google account authentication
  -> requested Classroom/Drive authorization
  -> account binding and persisted connection state

Manual sync / background worker
  -> account-bound authorization
  -> Classroom course enumeration
  -> post enumeration and attachment extraction
  -> Drive metadata + capability check
  -> download or Workspace export
  -> temporary staging + validation
  -> local import + durable status
  -> UI result / retry / version history
```

Mark which parts already exist, which component owns them, and the relevant tests. If the repository has a different sound architecture, keep it and adapt the flow.

## 4. Confirm product behavior before choosing APIs

Identify the exact product contract. Do not silently assume all Classroom surfaces are included.

Clarify only decisions that materially change the implementation:

- Is the app importing course announcements, course work/assignments, course work materials, student submissions, or a selected subset?
- Does the app save only Drive attachments, or also retain links, videos, and Forms as external resources?
- Is saving manual after a review, automatic after an initial approval, or both?
- Does a changed remote file create a new local version, replace an existing file, or require a user decision? Default to a new version or review action; never silent replacement.
- Does a course being archived/inaccessible stop future sync, hide it, or preserve it in history?
- Is the local library the canonical copy after import? Default: yes.
- Is the integration strictly student/read-only? Default: yes.

Record assumptions explicitly. Do not ask the user to decide package versions, API field masks, retry constants, or implementation details that can be determined from the repository and current official documentation.

## 5. Current Google API contract to verify

The following is the baseline contract verified on **2026-12-07**. Re-check it when implementing because Google APIs and package interfaces can change.

### 5.1 Classroom resource discovery

Use the endpoint matching the actual feature:

| Product data | Classroom API resource | Student-facing behavior |
|---|---|---|
| Courses | `courses.list` | Returns courses the requesting account may view; specify the student context where appropriate and filter states intentionally. |
| Assignments/questions | `courses.courseWork.list` | Students can view published coursework; drafts are teacher/admin-only. |
| Teacher-posted course materials | `courses.courseWorkMaterials.list` | Students can view published materials. |
| Announcements | `courses.announcements.list` | Students can view published announcements. |
| Student's own submission | `courses.courseWork.studentSubmissions.list` | A student can view their own work; do not request teacher/student-wide access for a student-only feature. |

Do not assume the above resources share one endpoint or one scope. Do not assume an assignment list includes the course's separate material posts or announcements.

### 5.2 Pagination is mandatory

For every list endpoint:

1. Send the request with a bounded page size appropriate to the API and client.
2. Read the returned items and `nextPageToken`.
3. Persist a checkpoint after a page when the operation may be interrupted.
4. Request the next page with the same request parameters and the returned token.
5. Continue until the token is absent/empty.
6. Treat the enumeration as complete only after the final page succeeds.

The API may return fewer items than `pageSize`; a short page does not prove the list is complete. Do not stop because the page contains fewer records than requested. A page token belongs to the original request shape; do not alter filters or sort order while continuing that token.

If a saved page token becomes invalid, restart that enumeration safely from the beginning and upsert results idempotently. Do not delete or mark previously known items as missing until the restarted enumeration completes.

### 5.3 Normalize the attachment types

Classroom material attachments can represent different resource types. Normalize them into a tagged union rather than flattening every item into `fileId`:

```text
Attachment
  DriveFile(id, title, alternateLink)
  Link(url, title)
  YouTubeVideo(id, title, alternateLink)
  Form(url, title, formId if supplied)
  Unknown(rawType, safeMetadata)
```

Rules:

- A `DriveFile` may be eligible for a Drive metadata check and download/export.
- A link remains a link. Do not scrape it or claim it is saved offline.
- A YouTube video remains an external video resource unless the user has explicitly requested and the platform/licensing rules permit another workflow. Do not silently download it.
- A Form remains an external form/resource; do not treat it as a PDF or attempt to fetch private content using guessed IDs.
- Preserve the Classroom post identity, course identity, attachment occurrence, original title, source URL, creation/update timestamps and post context even when the binary file is deduplicated locally.
- Unknown future attachment types must not crash enumeration or disappear. Store a safe unknown state and expose the original Classroom link when available.

A single Drive file can appear in several posts or courses. Model the **file**, the **remote version**, and each **Classroom occurrence** separately. Deduplicating bytes must not erase the distinct source posts or their due dates/context.

## 6. OAuth and account ownership

### 6.1 Choose scopes from features, not convenience

Start with the narrowest scopes that actually satisfy the product contract. Typical student read-only scopes to evaluate are:

| Capability | Scope to evaluate |
|---|---|
| Read courses | `https://www.googleapis.com/auth/classroom.courses.readonly` |
| Read student's coursework and grades | `https://www.googleapis.com/auth/classroom.coursework.me.readonly` |
| Read published course materials | `https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly` |
| Read published announcements | `https://www.googleapis.com/auth/classroom.announcements.readonly` |
| Read student's own submissions, if required | `https://www.googleapis.com/auth/classroom.student-submissions.me.readonly` |

Do not add every scope in the table by default. Add only what the visible feature needs. Do not use teacher/admin scopes such as `classroom.coursework.students` for a student-only flow.

Drive access requires a separate decision:

- `drive.file` is narrower, but it is limited to files created/opened with the app or explicitly shared through an eligible picker flow. Do not assume it can read every arbitrary Classroom attachment.
- `drive.readonly` allows read/download access across the user's Drive, but Google classifies it as a **restricted scope**. It can materially increase OAuth verification and security-assessment obligations when user data is stored/transmitted server-side.
- `drive.metadata.readonly` can read metadata but **cannot download file contents**.

If the product requires arbitrary files attached by teachers, prove that the chosen scope supports those files in the actual flow. Explain the broader-scope trade-off to the user/product owner. Do not quietly request a restricted scope or hide the consent consequences.

### 6.2 Separate authentication from authorization

- Authentication establishes which Google account is interacting with the app.
- Authorization grants specific API scopes for that account.
- A previously signed-in account does not imply every requested scope is granted.
- A cached account object does not imply a usable access token exists in a headless worker.
- `authorizationForScopes` and `authorizeScopes` have different behavior; the latter may require user interaction. Inspect the current `google_sign_in` API and platform package documentation before using either.

For Flutter `google_sign_in` 7.x, the current package documentation describes `GoogleSignIn.instance`, explicit initialization, authentication events, and scope authorization through the account's `authorizationClient`. Do not paste pre-7.0 examples without checking the migration guide and installed version.

### 6.3 Bind every operation to one account generation

Persist enough information to identify the connected account and local ownership, for example:

```text
providerAccountId
accountEmail (only if product needs to display it)
accountGeneration / accountEpoch
connectedAt
lastAuthorizationCheck
connectionState
```

At the start of every sync operation, capture the account ID and generation. Before every durable write, verify they still match the current connection. On disconnect or account switch:

1. Increment/invalidate the generation first.
2. Cancel active jobs and prevent new jobs from starting.
3. Make stale workers fail their generation check before writing.
4. Attempt token revocation/disconnect according to the provider API.
5. Clear authorization and connection metadata only after recording the new disconnected state.
6. Preserve already imported local files and user annotations unless the user explicitly asks to delete them.

Never use a stored email or numeric Google ID as the credential. Never log OAuth tokens, authorization headers, refresh tokens, signed URLs, or raw auth errors that contain secrets.

### 6.4 Background authorization is a hard gate

Before implementing automatic background sync, prove that the exact platform and plugin version can obtain an authorization token for the previously connected account **without opening interactive UI**.

- Do not call an interactive sign-in, account picker, consent screen, or Credential Manager flow from a headless callback.
- If a new scope requires consent, record a `needsUserAuthorization` state and ask the user to reopen the app and approve it. Do not create a retry loop.
- If the installed plugin has no documented headless account-bound API, isolate any lower-level/native bridge behind a small adapter, pin/test the dependency version, and document why that bridge is needed. Do not spread platform-interface calls across repositories/services.
- If account identity cannot be confirmed, stop the worker without importing anything. Mark the connection as needing user attention; do not silently switch to a different account.
- Obtain tokens just in time, respect their lifetime, and close owned HTTP clients. Do not persist access tokens as long-lived credentials.

A successful foreground sign-in is not evidence that the same code works after process death, app restart, account switch, or worker launch.

## 7. Drive metadata, capability checks, downloads and exports

### 7.1 Inspect metadata before transferring bytes

Fetch only the metadata fields needed by the workflow. Usually evaluate:

```text
id
name
mimeType
size
modifiedTime
version
md5Checksum
webViewLink
capabilities(canDownload)
```

Use `capabilities.canDownload` to determine whether the connected user can download the content. Do not infer download permission from a file's existence, title, owner, or a Classroom attachment reference.

Metadata fields can be absent. Google Workspace-native files may not provide ordinary binary `size` or `md5Checksum` values. Treat missing values as unknown, not zero and not proof of corruption.

### 7.2 Select the correct transfer path

| Drive content | Correct path | Notes |
|---|---|---|
| Ordinary binary file (PDF, image, uploaded document, archive, etc.) | `files.get` with `alt=media` | Stream the response to a temporary file. Do not buffer a large file entirely in memory. |
| Google Docs native file | `files.export` with a supported target MIME type | Choose the intended local format; PDF is common but not mandatory. |
| Google Slides native file | `files.export` with a supported target MIME type | Validate the actual exported format and bytes. |
| Google Sheets native file | `files.export` with a supported target MIME type | Consider spreadsheet fidelity and supported export formats; do not promise exact parity with the web app. |
| Google Vids or another type requiring a long-running download | Verify the current `files.download` long-running operation support | Do not assume `files.export` or `files.get?alt=media` works for this type. |
| Link, YouTube video, Form, unsupported Workspace type | Keep as an external resource or show an honest unsupported state | Do not invent a downloadable binary. |

The Drive API's standard `files.export` response is currently documented as limited to **10 MB**. Enforce the current documented limit and handle the API error clearly. Do not compare that export length with the source file's `size`; compare it with the configured export limit and validate the exported bytes themselves.

The Drive API also documents long-running `files.download` operations for supported downloads/exports, including Google Vids. Use this only when the requested resource and current API documentation support it. It is not a universal replacement for normal downloads or exports.

### 7.3 Stream into private staging

For each transfer:

1. Allocate a random, app-owned staging identifier. Never derive a filesystem path directly from a remote filename.
2. Create the temporary file inside the app's private storage on the same filesystem as the eventual destination when atomic rename is required.
3. Stream fixed-size chunks; update progress from actual bytes received.
4. Enforce a configured maximum byte count while streaming, not only from remote metadata.
5. Check cancellation between chunks and close the response, HTTP client and file handle on every exit path.
6. Compute a local SHA-256 digest over the bytes received. Treat provider `md5Checksum` as a remote comparison hint/integrity field, not as the local security hash.
7. Validate the file signature/content and parser acceptance where supported. File extension and `mimeType` metadata are not sufficient validation by themselves.
8. Flush/close the file before moving it into the library. Use an atomic same-filesystem rename where the platform/filesystem guarantees it.
9. Do not expose a partially downloaded file as a saved library item.

If range/resume is supported for that content type, persist the exact byte offset and validator needed to resume safely. Do not attempt partial export of Google Workspace documents; Drive documents that range downloads are not supported for Workspace exports.

### 7.4 Keep source and exported artifact identity separate

Store source metadata separately from the local exported artifact:

```text
Remote source:
  driveFileId, sourceMimeType, sourceVersion, sourceModifiedTime,
  providerChecksum (nullable), sourceWebViewLink

Local artifact:
  localAssetId, outputMimeType, outputExtension, byteLength,
  sha256, savedAt, relativePath

Export provenance:
  exportMimeType, exportMethod, sourceVersionAtExport,
  exportCompletedAt, app/parser version if relevant
```

Do not store a generated PDF's byte count as if it were the original Google Doc's source size. Do not use an exported PDF's checksum as the original Drive file's `md5Checksum`.

## 8. Remote/local identity and version preservation

### 8.1 Model the concepts separately

A robust design usually distinguishes:

- **Course:** Classroom course identity and current membership/state.
- **Post:** Assignment, course material, or announcement identity within a course.
- **Attachment occurrence:** A specific file/link/video/Form attached to a specific post.
- **Remote file:** Drive file identity.
- **Remote snapshot:** The version/modified time/checksum metadata observed during an inventory.
- **Local asset:** A validated immutable byte artifact stored by the app.
- **Saved material:** The user's library object, including title, subject/folder, annotations and bookmarks.

Do not conflate `courseId`, `courseWorkId`, `attachmentId`, `driveFileId`, local material ID, and content hash. They answer different identity questions.

### 8.2 Stable keys and duplicate handling

Use stable provider IDs for remote identity. For example:

```text
(courseId, postType, postId)                 -> Classroom post
(courseId, postId, attachmentOrdinal/type)   -> attachment occurrence
(driveFileId)                                 -> remote Drive source
(sha256)                                      -> identical local bytes
```

The exact schema can differ, but its uniqueness rules must preserve distinct source occurrences. If the same Drive file appears in two courses/posts, one local byte asset may serve both occurrences while the UI still displays both source relationships.

Do not deduplicate solely by title, file size, URL text, or filename. Use a content digest after downloading when byte-level identity matters. Provider MD5 may help identify ordinary Drive binary files, but Google Workspace-native exports often do not provide a comparable source checksum.

### 8.3 Detect changes without destroying the old copy

Compare available remote signals, in this order of usefulness:

1. Provider `version` when available and meaningful for the file type.
2. Provider `modifiedTime`.
3. Provider `md5Checksum` for ordinary binary content when present.
4. A freshly downloaded/exported local SHA-256 when the user requests or the policy requires byte-level confirmation.

No single metadata field is available for every file type. Create a deterministic `versionKey` from the available source signals and document its fallback behavior. Do not treat a missing checksum as a change or an unchanged file.

When a changed source is found:

- Keep the previous local asset and saved-material identity.
- Store the new remote snapshot as pending review or pending save.
- Give the user a clear choice such as save new version, keep current, or review later.
- When saving a new version, create a new immutable local asset/version record and preserve old bookmarks/annotations and source metadata.
- Update the acknowledged remote version only after the selected action is committed.

Never mark a changed remote snapshot as handled merely because metadata was fetched.

### 8.4 Reconcile course membership conservatively

A course that is absent from one partial or failed list response is not proven deleted/inaccessible. Only reconcile the course inventory after all pages succeed. Preserve past local materials if a course is archived, inaccessible, removed from the student's visible list, or temporarily unavailable. Keep these states distinct where the API provides enough evidence; otherwise use `unknown/unavailable` rather than inventing a cause.

A remote post/file disappearing does not authorize local deletion. Preserve the local material and its provenance. An explicit local delete should create a durable exclusion/tombstone if the product must prevent automatic re-import; provide an explicit restore action if that is part of the product.

## 9. Durable sync state and local commit protocol

### 9.1 Use explicit states

Use a state machine with names that match observable behavior. An example:

```text
DISCOVERED
  -> METADATA_CHECKED
  -> READY
  -> DOWNLOADING
  -> STAGED
  -> VALIDATED
  -> COMMITTING
  -> SAVED

Non-terminal/alternative states:
  UNSUPPORTED
  UNAVAILABLE
  NEEDS_PERMISSION
  NEEDS_USER_AUTHORIZATION
  RETRY_WAIT
  PARTIAL_FAILURE
  CANCELLED
  CHANGED_REMOTE
  DELETED_BY_USER
```

Do not use one boolean such as `synced=true` to represent discovered, checked, downloaded, imported, and version-acknowledged. A file can be checked without being saved; a batch can finish with partial failures.

Transitions must be validated. Examples:

- `READY -> DOWNLOADING` only when download capability and local policy checks pass.
- `DOWNLOADING -> STAGED` only after the response stream completes successfully.
- `STAGED -> VALIDATED` only after size, digest and file validation pass.
- `VALIDATED -> SAVED` only after the file is durably placed and the corresponding DB identity is committed/recoverable.
- A retryable failure does not erase the last successful local asset.

### 9.2 Database and filesystem are not one transaction

SQLite transactions cannot atomically commit an independent file rename. Use a recoverable protocol, not an optimistic assumption.

A safe pattern:

1. Create a durable import/staging journal row with a generated operation ID, remote snapshot key, temp path, intended destination, expected owner generation, and state.
2. Download to the temp path without holding a DB transaction.
3. Validate bytes and compute SHA-256.
4. Update the journal to a prepared/validated state in a short DB transaction.
5. Move/rename the validated file to its immutable final path.
6. In a short DB transaction, attach the final asset to its saved material/version and mark the journal complete. Verify account generation, operation ownership and expected prior revision in this transaction.
7. On startup/retry, reconcile incomplete journal rows by inspecting the recorded temp/final paths and validating their hashes. Finish a provably complete operation or safely resume/remove only the operation's own temp file.

The exact ordering may be adapted to the existing storage architecture, but every crash point must have a defined recovery action. Do not delete an existing good file before the replacement's durable commit. Do not clean arbitrary files based on a loose filename pattern.

### 9.3 Keep transactions short and migrations forward-only

- Never await Classroom/Drive requests, file streaming, hashing of large files, or PDF parsing inside a SQLite transaction.
- Keep each DB transaction bounded to local state changes that must commit together.
- Add forward-only migrations; never edit an already-applied migration.
- Migration logic must preserve existing material IDs, bookmark/annotation references, saved files, source identities and user preferences unless the product owner has approved a change.
- Test migrations from every supported prior schema version, including realistic old databases that may lack later feature tables.
- Do not swallow migration exceptions. Report the failing version and preserve a recoverable copy before any destructive repair.

## 10. Concurrency, leases and idempotency

Background and foreground sync can overlap. A process can die while holding in-memory state. Protect durable writes, not just buttons.

For each independently synchronized course (or another deliberate unit of work), use a durable lease/ownership record containing at least:

```text
workKey
ownerToken (unguessable operation UUID)
accountGeneration
acquiredAt
expiresAt
leaseRevision / fencing token if supported
```

Rules:

1. Acquire a lease transactionally. Two owners must not both believe they own the same active work key.
2. Renew only when the current owner token and account generation still match.
3. Check lease ownership and account generation before writing checkpoints, publishing progress state, importing a file, updating course status, or acknowledging a version.
4. A worker that loses its lease must stop writing immediately. It must not overwrite the new owner's progress or final state.
5. Release only the lease owned by the current operation. Do not delete a newer owner's lease in `finally`.
6. Use a bounded expiry so a process crash does not block sync forever. Define the clock source and tolerate clock changes conservatively.
7. Make every import idempotent with a stable operation/remote snapshot key and unique DB constraints where appropriate.
8. Do not use `Timer`, arbitrary sleep, or UI disable state as a substitute for mutual exclusion.

Use unique WorkManager work names/policies to prevent accidental duplicate scheduling, but retain DB-level leases because scheduling uniqueness alone does not protect a second process, foreground action, or stale worker from mutating local data.

## 11. Retry, error classification and partial success

Inspect both the HTTP status and Google's structured error `reason`/details. Do not classify every HTTP 403 as the same problem.

| Failure | Default action | User-visible state |
|---|---|---|
| 400 / `INVALID_ARGUMENT` | Do not retry unchanged request. Fix parameters or invalidate/restart a bad page-token enumeration. | Actionable integration error; preserve existing local data. |
| 401 / invalid credentials | Reacquire/refresh authorization once using the documented non-interactive path if available; otherwise require foreground reconnect. | Reconnect or authorization needed. |
| 403 insufficient scope / permission denied | Do not loop. Identify the missing scope or file permission; request new consent only from a user-driven foreground flow. | Needs permission/authorization or unavailable. |
| 403 `rateLimitExceeded` / `userRateLimitExceeded` | Retry with bounded exponential backoff and jitter; honor `Retry-After` where supplied. | Temporarily delayed. |
| 404 `notFound` | Treat as inaccessible or nonexistent; Google documents both possibilities. Do not call it deleted without independent evidence. | Remote file unavailable; keep local copy. |
| 429 | Retry with bounded exponential backoff and jitter; honor `Retry-After`. | Temporarily delayed. |
| 500 / 502 / 503 / 504 | Retry with bounded exponential backoff and jitter. | Temporary service failure; retry later. |
| Timeout / network loss | Retry only if operation is safe/idempotent; resume/restart transfer using verified range support. | Offline/interrupted; retain checkpoint. |
| Unsupported attachment or export type | Do not retry as if transient. Keep the source link and status. | Unsupported / open in Classroom. |
| Local storage full / write failure | Stop transfer, close handles, retain existing assets and safe journal state. Retry only after user/storage action. | Not enough storage / could not save. |
| Validation failure / checksum mismatch | Delete only the current operation's corrupt temp file, record failure, and retry from source only if policy permits. Never mark saved. | Download invalid; retry available. |
| User cancellation / worker stop | Cooperatively stop, close resources, retain durable checkpoint and previous library state. | Cancelled or paused, not failed-successfully. |

Retry policy requirements:

- Bounded attempt count and maximum elapsed time per run.
- Exponential growth with random jitter to prevent synchronized retry storms.
- Honor a valid server `Retry-After` value when present.
- Do not retry invalid arguments, unsupported types, hard permission denial, or missing consent unchanged.
- Keep per-file failures independent where possible so one unavailable attachment does not erase successful results from the same course.
- Report counts accurately: discovered, already saved, ready, saved, skipped/unsupported, unavailable, failed, and cancelled.
- A partial-success batch must remain visibly partial. Never convert it to "up to date" merely because the worker returned normally.

## 12. Background execution strategy

Pick the execution primitive from the user's intent, expected duration, platform and Android API level. Do not pick WorkManager automatically for every transfer.

### 12.1 Android

- Use WorkManager for deferrable background work that can tolerate system scheduling and constraints, such as periodic inventory refresh or bounded sync batches.
- Periodic WorkManager intervals have a 15-minute minimum and are not exact alarms. Constraints and system optimization determine when the work actually runs. Never promise that a sync runs at an exact time.
- Break background sync into bounded batches. Persist a checkpoint before yielding so another invocation can resume.
- When a constraint becomes unmet, a worker can be stopped. Check cancellation/stopped state during pagination and every transfer chunk; close network clients, files and DB handles.
- WorkManager's ordinary worker execution has a time budget. Android documentation describes workers being stopped at the execution deadline; plan for interruption instead of relying on a long uninterrupted task.
- For a user-started long download, evaluate Android's User-Initiated Data Transfer job on supported Android versions. Evaluate long-running WorkManager/foreground service behavior and current Android 16 job quota implications before choosing it. Do not hide a long user transfer inside an ordinary periodic worker.
- Set network/battery/storage constraints to match the product promise. For example, an optional automatic sync may wait for unmetered network or charging; a user pressing Save should not silently wait for a constraint they were never shown.
- Make task registration idempotent and use unique work. Avoid enqueuing a new periodic chain on every app launch.

### 12.2 iOS and other platforms

Do not transfer Android assumptions to iOS. BackgroundTasks scheduling and execution are system-controlled and have different time, launch and authentication behavior. Workmanager's package abstraction does not make platform guarantees identical. Implement and test a separate iOS policy; state clearly when sync is best-effort and may wait until the system grants runtime.

### 12.3 Worker lifecycle

A background entry point must:

1. Initialize Flutter/plugin registrants exactly as required by the installed plugin version.
2. Open its own store/DB connection if the architecture requires an independent isolate/process connection.
3. Load the persisted account generation and verify the user is still connected.
4. Acquire the durable lease before remote mutation.
5. Obtain account-bound non-interactive authorization; stop cleanly if unavailable.
6. Run a bounded amount of work and save checkpoints.
7. Close owned API clients, streams, files and DB handles in `finally`.
8. Return retry/failure status only according to the worker framework's contract; do not return success for a failed batch just to suppress retries.

The foreground UI and the worker must not assume they share in-memory stores, caches, notifiers, authentication objects, or cancellation flags.

## 13. User-facing flow and truthful status

For a manual first-time save, prefer a flow that lets the student understand what is about to enter their library:

```text
Connect Google account
  -> explain requested data/scopes
  -> choose courses
  -> choose local destination
  -> check Classroom inventory
  -> review supported files, links, unsupported items and estimated sizes
  -> explicitly Save
  -> show per-file progress and partial results
  -> offer retry / open source / save changed version
```

Product-specific flows may be simpler, but maintain these distinctions:

- **Connected** is not the same as **authorized for every scope**.
- **Checked** is not the same as **downloaded**.
- **Downloaded** is not the same as **validated**.
- **Validated** is not the same as **saved in the library**.
- **Saved** is not the same as **latest remote version**.
- **No changes found** is not the same as **no permission problems**.
- **Partial success** is not the same as **complete**.

Show which course is affected, what action failed, and what the student can do. Do not expose raw API error dumps or sensitive IDs in normal UI. Preserve previous successful files when another file fails.

Automatic sync should be opt-in and bounded. A reasonable policy is to require one successful user-reviewed save before enabling automatic saving for that course, but follow the actual product decision. Never auto-download unbounded course inventories without storage/network policy and a visible way to pause or disable it.

Disconnect/account-switch UI must explain what happens to already saved local files. The safe default is to disconnect remote access while retaining the local library.

## 14. Security, privacy and storage safeguards

- Store tokens only in the platform's supported secure credential store, or keep them in memory if that is the documented SDK model. Never store secrets in ordinary SQLite preference rows, source control, debug output or crash breadcrumbs.
- Do not expose OAuth tokens to the UI layer or persist them in job payloads. A worker should reacquire authorized access using the supported platform/account binding mechanism.
- Keep downloaded material in app-private storage unless the user explicitly exports it elsewhere.
- Validate remote filenames; generate local names/IDs. Prevent path traversal, absolute paths, duplicate separators, reserved names and symlink/path escape.
- Enforce file size limits while streaming and ensure enough free space for staging plus the final copy where the import process duplicates bytes.
- Keep only necessary metadata. Avoid storing rosters, teacher emails, grades, submission bodies, or unrelated Drive metadata when the product does not use them.
- Keep logs structured and useful but redact tokens, email addresses where unnecessary, file contents, signed URLs and full Classroom/Drive payloads.
- Do not upload or share imported material without explicit user intent and an appropriate authorization/security review.
- Deleting an account connection must not accidentally delete the local library. Local deletion and remote unlinking are separate product actions.
- Never claim FERPA, GDPR, or other legal compliance based solely on these engineering controls. Flag legal/policy review when the intended data flow requires it.

## 15. Testing strategy

Use fake Classroom and Drive gateways for deterministic tests, real SQLite for persistence/transaction behavior, and a separate test package/account for live integration checks. Do not reset the owner's normal app data or use a production Google account in destructive tests.

### 15.1 Required unit tests

**Pagination and inventory**

- Empty first page.
- One page with no next token.
- Multiple pages where a page contains fewer than `pageSize` results but has a next token.
- Duplicate post/file occurrences across pages.
- Invalid page token causes a safe full restart.
- Failure on a later page does not mark unseen courses/posts as removed.
- CourseWork, CourseWorkMaterial and announcements are enumerated independently when selected.
- Student-visible published filtering is applied; drafts are not fabricated into student-visible content.

**Attachment handling**

- Drive file, link, YouTube video, Form, unknown attachment type.
- Same Drive file appears in multiple posts/courses.
- Unsupported MIME type and unsupported export type.
- `canDownload=false` does not start a download.
- Missing `size`, `md5Checksum`, `version` or `modifiedTime` is handled as unknown.

**Authorization and account switching**

- Required scope already granted.
- New scope requires foreground consent.
- Missing/expired token.
- Background token unavailable without user interaction.
- Token belongs to a different Google account than the saved connection.
- Account switch/disconnect while pagination is in flight.
- Stale worker attempts a checkpoint/import after account generation changes.
- No tokens, auth headers or sensitive payloads appear in logs.

**Download and validation**

- Binary download streams multiple chunks.
- Network failure mid-stream.
- Cancellation mid-stream.
- Declared size differs from actual streamed bytes.
- Configured size limit is exceeded even when metadata lies or is absent.
- SHA-256 and file signature validation pass/fail.
- Google Workspace export uses the export endpoint and correct MIME type.
- Export output is near/over the documented limit.
- The source Drive `size` is absent/different from exported byte length.
- A 10 MB export-limit response is shown as an export limit, not a corrupt source file.
- Range resume is used only for supported binary downloads and is rejected for Workspace exports.

**State, version and persistence**

- Existing file is preserved when a new version is discovered.
- New version commit preserves old bookmarks/annotations.
- Same source snapshot imported twice is idempotent.
- Same content in two posts shares bytes without losing either source occurrence.
- Crash after temp write, after validation, after final rename, and before/after DB completion is recoverable.
- Stale import journal does not delete an unrelated file.
- Local deletion tombstone prevents unintended reimport and explicit restore works if supported.
- Migrations preserve prior library data and old schema variants.

**Retry, lease and cancellation**

- 401 refresh/re-authorize once, then stop/request reconnect.
- 403 insufficient scope is not retried unchanged.
- 403 rate-limit reason is retryable.
- 404 preserves the local file and is not labelled definitely deleted.
- 429 and 5xx use bounded backoff.
- Cancellation closes resources and persists a checkpoint.
- Competing foreground/background leases cannot overwrite each other's status.
- Expired lease recovery works after a simulated process crash.
- One failed file does not erase successes from the same course.

### 15.2 Required integration tests

At minimum, use real local SQLite and the real importer with fake network boundaries to prove:

1. Course enumeration → post enumeration → attachment inventory.
2. Review → save → result screen → retry one failed item.
3. Changed remote file → save as new version → old bookmarks still open the old local version.
4. Account switch while a worker is paused → worker cannot import or publish stale results.
5. Worker restart resumes at a durable checkpoint without duplicating materials.
6. Disconnect retains the local library and prevents further remote access.
7. A partially inaccessible course remains visible with an accurate state and its saved files remain readable.

### 15.3 Required device/emulator checks

When the request affects UI or background execution, run on an isolated app ID/package or disposable emulator profile. Inspect actual screenshots rather than assuming a successful widget test proves layout.

Cover, as applicable:

- Normal device size and a narrow logical width.
- Increased system text scale.
- Light and dark appearance.
- Empty, loading, progress, partial failure, offline, reconnect and permission states.
- App backgrounded during transfer.
- Worker cancellation, process restart and subsequent recovery.
- Battery/network/storage constraints.

Do not claim OEM process-kill reliability from an emulator-only test. Do not claim live Google authorization from mocked adapters. Record physical-device and real-account checks as external verification when unavailable.

## 16. Definition of done

A change is done only when all applicable items are true:

- [ ] The product scope and student/teacher role are explicit.
- [ ] Current API endpoints, fields, OAuth scopes and dependency APIs were checked against official docs and installed versions.
- [ ] The selected scopes are least-privilege for the implemented feature; restricted Drive-scope trade-offs are documented.
- [ ] Account identity, token authorization, scope expansion, account switch and disconnect behavior are distinct and tested.
- [ ] Background authentication is proven for the target platform, or background sync stops safely and asks for foreground authorization.
- [ ] Every required Classroom list is fully paginated before reconciliation.
- [ ] Attachment kinds are preserved and unsupported resources are not misrepresented as files.
- [ ] Drive download/export selection is correct; capability, size, output limits and validation are enforced.
- [ ] Remote source metadata and local exported artifact metadata are stored separately.
- [ ] Existing local versions, bookmarks, notes and source history survive remote changes and failures.
- [ ] File staging, DB commit, crash recovery, leases, idempotency and cancellation have deterministic tests.
- [ ] Retry behavior distinguishes transient quota/service failures from permanent permissions/request errors.
- [ ] User-visible statuses distinguish checked, downloaded, saved, changed, unsupported, unavailable and partial failure.
- [ ] Migrations are forward-only and tested against prior schema versions.
- [ ] Relevant analyzer, unit, integration and device checks were run; outputs were inspected.
- [ ] Screenshots were inspected for UI changes.
- [ ] Documentation and project state were updated where behavior changed.
- [ ] The final report lists actual checks, failures, unverified boundaries and remaining manual verification. No claim is stronger than its evidence.

## 17. Required final report format

When finishing a task with this skill, report:

```text
Implemented
- What user-visible behavior changed.
- Important files/modules changed.

Data and authorization
- Classroom resources and Drive content types covered.
- Exact OAuth scopes added/removed and why.
- Account-switch/disconnect behavior.

Reliability
- Pagination, checkpoint, lease and retry behavior.
- File staging/validation/version-preservation behavior.
- Known failure states and recovery path.

Verification
- Exact commands run and pass/fail results.
- Test counts and test boundaries.
- Emulator/device, OS/API level, viewport/text scale and screenshots inspected.
- Whether a real Google test account was used.

Not verified
- Live Google scopes/consent, real Classroom/Drive permissions, unattended background execution, OEM behavior, production quotas, or any other boundary not tested.
```

Never end with only "implemented successfully" or "all tests pass". State what those tests actually proved.

## 18. Official references

These links are the starting point, not a substitute for checking the current contract during implementation. Research snapshot: **2026-12-07**.

### Google Classroom

- [Classroom API REST reference](https://developers.google.com/workspace/classroom/reference/rest)
- [Choose Google Classroom API scopes](https://developers.google.com/workspace/classroom/guides/auth)
- [List courses](https://developers.google.com/workspace/classroom/reference/rest/v1/courses/list)
- [List coursework](https://developers.google.com/workspace/classroom/reference/rest/v1/courses.courseWork/list)
- [List course work materials](https://developers.google.com/workspace/classroom/reference/rest/v1/courses.courseWorkMaterials/list)
- [List announcements](https://developers.google.com/workspace/classroom/reference/rest/v1/courses.announcements/list)
- [List student submissions](https://developers.google.com/workspace/classroom/reference/rest/v1/courses.courseWork.studentSubmissions/list)
- [Get user profile](https://developers.google.com/workspace/classroom/reference/rest/v1/userProfiles/get) — note its additional profile/roster scope requirements before using it for account checks.

### Google Drive and OAuth

- [Drive API authorization scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)
- [Manage file metadata and capabilities](https://developers.google.com/workspace/drive/api/guides/file-metadata)
- [Download and export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads)
- [Drive `files.export` reference](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export)
- [Resolve Drive API errors](https://developers.google.com/workspace/drive/api/guides/handle-errors)
- [Drive API quotas](https://developers.google.com/workspace/drive/api/guides/quotas)
- [Google Sign-In: Flutter package](https://pub.dev/packages/google_sign_in)
- [Google Sign-In: current Dart API docs](https://pub.dev/documentation/google_sign_in/latest/)
- [Google Identity: authenticate with a backend](https://developers.google.com/identity/sign-in/android/backend-auth) — relevant only if the product has a backend; verify ID tokens server-side and never trust a plain client-supplied user ID.

### Android background work and Flutter packages

- [Android background task scheduling](https://developer.android.com/develop/background-work/background-tasks/persistent)
- [WorkManager: define work, constraints and periodic intervals](https://developer.android.com/develop/background-work/background-tasks/persistent/getting-started/define-work)
- [WorkManager: manage, stop and cancel work](https://developer.android.com/develop/background-work/background-tasks/persistent/how-to/manage-work)
- [WorkManager: long-running workers](https://developer.android.com/develop/background-work/background-tasks/persistent/how-to/long-running)
- [Android user-initiated data transfer jobs](https://developer.android.com/develop/background-work/background-tasks/uidt)
- [Flutter Workmanager package](https://pub.dev/packages/workmanager)
- [Flutter sqflite package](https://pub.dev/packages/sqflite)

## 19. Research facts verified for this revision

The following facts were checked against the linked documentation on 2026-12-07. Re-check them when executing this skill:

- Classroom list methods return `nextPageToken`; fewer returned items than requested does not mean pagination is complete.
- Student-visible coursework, course work materials, and announcements are restricted to published content; role and endpoint determine required scopes.
- Classroom coursework and course work materials are separate resources and should not be assumed to be returned by one list request.
- Drive binary files use `files.get` with `alt=media`; Google Workspace-native documents use `files.export` with a supported MIME type.
- The documented standard `files.export` output limit is 10 MB.
- Drive `capabilities.canDownload` should be checked before download/export.
- `drive.metadata.readonly` does not grant access to file content. `drive.file` is narrower but applies only to files the app creates/opens or the user shares with it through an eligible picker flow. `drive.readonly` is restricted.
- Current `google_sign_in` documentation uses the 7.x API shape with explicit initialization and an account authorization client; older examples need migration review.
- WorkManager periodic intervals have a 15-minute minimum and are not exact. Constraints can stop running work; workers must cooperate with cancellation and close resources.
- Android provides a user-initiated data-transfer job for eligible long-running user-started transfers. Android 16 changes the quota considerations for long-running workers using foreground services.
