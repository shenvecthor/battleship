# Operation Nightfall v5 — Realtime Database review

## Rollout

1. Save a copy of the deployed Realtime Database rules and the previous game build. The supplied rules cover the game at the database root. If other apps use this database, merge their permissions first. Replacing the root rules without doing this can block them.
2. Keep Firebase Anonymous Authentication enabled. The existing project configuration in the HTML is unchanged. Use a staging project or emulator for the first rollout.
3. Let active matches finish. Coordinate the release of the included HTML with publishing the complete `firebase-rules.json` in **Realtime Database → Rules**. These two files use the same room protocol. Older clients can fail to create or join rooms. Extracting the ZIP does not publish any rules.
4. Refresh both clients, create a new room, and test one public and one private match. Check ready status, a shot from each side, a disconnect and a rematch. If you roll back, restore both the prior HTML and rules. Treat old sessions and PINs as expired when changing builds.

## What changed

| Area | Finding in the submitted file | Revised behavior |
| --- | --- | --- |
| Fleet privacy | Direct reads of the opposing fleet were already denied. The lobby was readable with a known PIN throughout play. | Only the owner's role can read its placement. Paired lobby state is restricted to the two seats. Signed-in users can see the register and look up waiting rooms. |
| Seats and room lifecycle | The guest UID could be cleared. An old host UID could block a new host from reusing a closed PIN. A separate cleanup write could leave stale state. | Guest assignment and deployment happen together. Public seats require an active request and host acceptance. A new room replaces the whole previous room in one write. A six-hour-old room with a recent player heartbeat stays protected. |
| Fleet lock | A ready player could reverse readiness. The old placement checks allowed extra ships, fractional positions, off-board ships and overlaps. | Each role submits the five v5 ship classes in game order. Positions must fit without overlap. Readiness cannot be reset for the same round. |
| Moves | A shot could be stored without passing the turn, and the lobby counter could change by itself. | A new move, its numbered slot, the pending pointer, the turn and the counter change together. Only the defender can add a result, and the pending pointer must clear with it. |
| Mods | Results accepted unrestricted lists of coordinates and inconsistent fields. | Sonar reports a count from 0 to 10. Recon contacts must lie in the eight neighboring cells. Sunk cell lists follow the named ship's length and line and include the target. Aegis leaves the coordinate unspent. |
| Ending | An early fleet reveal was accepted. The client displayed a win even after a rejected forfeit claim. | Fleet sharing opens once the match is over. The server checks the opponent's offline flag and 45-second grace interval. The client waits for confirmation. Both players must vote before the host resets the round. |
| Reconnect | Disconnect cleanup was registered once. | The client re-registers after reconnecting and restores the host listing with its visibility setting. |

## Verification

The submitted and revised files both compiled in the local Firebase Realtime Database emulator. The supplied file accepted the readiness reversal, guest UID deletion, unlinked shot, isolated counter update and early reveal checks in synthetic rooms. Direct opponent fleet reads were denied.

The revised file passed 157 local checks, including 92 expected denials. Two simulated users also exercised the game's relay code with Firebase JS SDK 10.12.5 and database emulator 4.11.2. The checks covered public and private joins, visibility changes, denied cross-fleet reads and out-of-turn writes, twelve moves, reveal, rematch, disconnects and private host re-listing. No production project was accessed or changed.

To repeat the rules checks, use a dedicated local Realtime Database emulator on 127.0.0.1 port 9104 with a demo project. Run `python test_firebase.py` from this directory with Python 3 and assertions enabled. The script uses only the Python standard library, a random demo namespace and synthetic users. It loads the adjacent rules and writes test fixtures to the local emulator. The separate two-client integration run is not part of this script.

## Remaining limits

- The defender's device decides hits, sinkings, sonar counts, repairs and final outcomes. The rules constrain message structure, ownership and timing. A modified client can still lie about the contents of its own board. Competitive play needs a trusted service to store hidden state and adjudicate actions, including mod usage.
- A four-digit private PIN is guessable. Use host approval for private games too, or a high-entropy invitation, if access must be tightly controlled. Anonymous accounts alone do not prevent request spam.
- A private listing still contains public summary information and the host UID. Do not use secrets as battle names or callsigns. Changing a listed room to private removes its PIN from the register but cannot erase it from prior viewers' memories.
- The wire protocol recognizes the current four offensive mod IDs and five ship classes. Changes to those IDs, fleet order, board size or move payloads require matching rule and test changes. Ship skins, local damage visuals and replays require no additional database fields.

## Firebase references

- [Realtime Database rule scope and cascading grants](https://firebase.google.com/docs/database/security/core-syntax)
- [Validation, old and proposed data, and delete behavior](https://firebase.google.com/docs/database/security/rules-conditions)
- [Local Realtime Database Emulator](https://firebase.google.com/docs/emulator-suite/connect_rtdb)
- [Presence and disconnect handlers](https://firebase.google.com/docs/database/web/offline-capabilities)
