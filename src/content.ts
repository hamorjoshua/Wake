import type { Action, Scenario } from './rules.ts'
export { limit } from './rules.ts'
export const id = 'wake'
export const name = 'Wake'
export const title = 'The Last Ferry'
export const unit = 'Crossing'
export const goal =
  'Evacuate six islands before the tide turns. Choose two parties at each dock to staff the refuge.'
export const help =
  '<h3>Fill the refuge</h3><p>Bring at least the required number of medics, builders and pilots to safety by the sixth crossing. Count people, not parties. Extra workers cannot fill another role.</p>\n <h3>Leave no party split</h3><p>Take exactly two of the four parties at each dock. Each person needs one seat. Tap a pair to sail at once. The other two parties stay behind and the ferry never returns.</p>\n <h3>Tow a skiff</h3><p>Any number of pilots aboard adds one seat to the next crossing only. Base capacity depends on the tide. Open Tide log to read all six manifests before committing.</p>'
export const lessons = [
  'Sail with B and D. These five people fill the boat. The pilot also tows a skiff to the next island.',
  'Take A and C. The extra seat allows six people to board despite a five-seat tide.',
  'Choose A and D. The builders now have all nine people they need.',
  'Bring A and D. Four medics join the refuge. The two spare builders cannot replace missing pilots.',
  'Take B and D. The larger pilot crew brings us within one pilot of the goal.',
  'Bring A and B. After the sixth crossing all three crews must meet their minimums.',
]
export const guide: Scenario = {
  needs: [9, 9, 10],
  docks: [
    {
      capacity: 5,
      parties: [
        { job: 0, size: 2 },
        { job: 2, size: 1 },
        { job: 1, size: 1 },
        { job: 1, size: 4 },
      ],
    },
    {
      capacity: 5,
      parties: [
        { job: 0, size: 2 },
        { job: 2, size: 3 },
        { job: 1, size: 4 },
        { job: 0, size: 3 },
      ],
    },
    {
      capacity: 6,
      parties: [
        { job: 2, size: 4 },
        { job: 1, size: 4 },
        { job: 0, size: 4 },
        { job: 1, size: 1 },
      ],
    },
    {
      capacity: 6,
      parties: [
        { job: 0, size: 4 },
        { job: 1, size: 4 },
        { job: 2, size: 1 },
        { job: 1, size: 2 },
      ],
    },
    {
      capacity: 6,
      parties: [
        { job: 2, size: 2 },
        { job: 0, size: 2 },
        { job: 1, size: 2 },
        { job: 2, size: 4 },
      ],
    },
    {
      capacity: 7,
      parties: [
        { job: 2, size: 3 },
        { job: 0, size: 3 },
        { job: 1, size: 1 },
        { job: 2, size: 1 },
      ],
    },
  ],
}
export const line: Action[] = [4, 1, 2, 2, 4, 0]
// Practice starts partway through a separate scenario.
export const practice: { scenario: Scenario; prefix: Action[]; hint: string }[] = [
  {
    scenario: {
      needs: [11, 9, 9],
      docks: [
        {
          capacity: 6,
          parties: [
            { job: 2, size: 4 },
            { job: 0, size: 3 },
            { job: 1, size: 3 },
            { job: 1, size: 1 },
          ],
        },
        {
          capacity: 5,
          parties: [
            { job: 1, size: 2 },
            { job: 2, size: 3 },
            { job: 0, size: 3 },
            { job: 1, size: 3 },
          ],
        },
        {
          capacity: 5,
          parties: [
            { job: 2, size: 1 },
            { job: 1, size: 4 },
            { job: 0, size: 4 },
            { job: 2, size: 3 },
          ],
        },
        {
          capacity: 5,
          parties: [
            { job: 1, size: 3 },
            { job: 0, size: 2 },
            { job: 2, size: 1 },
            { job: 1, size: 2 },
          ],
        },
        {
          capacity: 7,
          parties: [
            { job: 0, size: 2 },
            { job: 2, size: 2 },
            { job: 1, size: 2 },
            { job: 0, size: 4 },
          ],
        },
        {
          capacity: 7,
          parties: [
            { job: 1, size: 2 },
            { job: 0, size: 1 },
            { job: 2, size: 4 },
            { job: 1, size: 4 },
          ],
        },
      ],
    },
    prefix: [2, 5, 1, 0],
    hint: 'Two islands left. Check the builders available at the final dock before leaving this one.',
  },
  {
    scenario: {
      needs: [16, 7, 8],
      docks: [
        {
          capacity: 5,
          parties: [
            { job: 0, size: 1 },
            { job: 2, size: 2 },
            { job: 0, size: 4 },
            { job: 1, size: 1 },
          ],
        },
        {
          capacity: 7,
          parties: [
            { job: 2, size: 1 },
            { job: 0, size: 3 },
            { job: 1, size: 4 },
            { job: 0, size: 1 },
          ],
        },
        {
          capacity: 6,
          parties: [
            { job: 2, size: 2 },
            { job: 2, size: 1 },
            { job: 0, size: 3 },
            { job: 1, size: 2 },
          ],
        },
        {
          capacity: 7,
          parties: [
            { job: 0, size: 4 },
            { job: 2, size: 2 },
            { job: 1, size: 3 },
            { job: 2, size: 1 },
          ],
        },
        {
          capacity: 6,
          parties: [
            { job: 2, size: 3 },
            { job: 1, size: 2 },
            { job: 0, size: 4 },
            { job: 2, size: 1 },
          ],
        },
        {
          capacity: 6,
          parties: [
            { job: 2, size: 3 },
            { job: 0, size: 1 },
            { job: 1, size: 2 },
            { job: 1, size: 4 },
          ],
        },
      ],
    },
    prefix: [5, 3],
    hint: 'Pilots grant a seat on the very next trip. Look for a pair that needs that extra seat.',
  },
]
// Keep these in order. Case numbers identify local saves and playtest records.
// prettier-ignore
export const cases: Scenario[] = [
  {"needs":[9,9,13],"docks":[{"capacity":5,"parties":[{"job":0,"size":3},{"job":2,"size":2},{"job":2,"size":3},{"job":1,"size":3}]},{"capacity":5,"parties":[{"job":0,"size":3},{"job":1,"size":3},{"job":2,"size":3},{"job":1,"size":2}]},{"capacity":7,"parties":[{"job":1,"size":2},{"job":2,"size":3},{"job":0,"size":1},{"job":0,"size":3}]},{"capacity":6,"parties":[{"job":2,"size":4},{"job":0,"size":2},{"job":1,"size":2},{"job":1,"size":3}]},{"capacity":5,"parties":[{"job":2,"size":1},{"job":1,"size":1},{"job":0,"size":2},{"job":0,"size":4}]},{"capacity":5,"parties":[{"job":1,"size":2},{"job":1,"size":4},{"job":2,"size":2},{"job":0,"size":4}]}]},
  {"needs":[10,12,10],"docks":[{"capacity":5,"parties":[{"job":1,"size":3},{"job":1,"size":2},{"job":0,"size":3},{"job":2,"size":4}]},{"capacity":5,"parties":[{"job":2,"size":2},{"job":1,"size":1},{"job":2,"size":1},{"job":0,"size":4}]},{"capacity":5,"parties":[{"job":1,"size":4},{"job":2,"size":1},{"job":1,"size":3},{"job":0,"size":4}]},{"capacity":5,"parties":[{"job":0,"size":1},{"job":1,"size":4},{"job":2,"size":1},{"job":2,"size":2}]},{"capacity":7,"parties":[{"job":2,"size":4},{"job":0,"size":4},{"job":1,"size":2},{"job":2,"size":3}]},{"capacity":6,"parties":[{"job":1,"size":3},{"job":0,"size":1},{"job":0,"size":4},{"job":2,"size":4}]}]},
  {"needs":[12,10,11],"docks":[{"capacity":6,"parties":[{"job":2,"size":3},{"job":0,"size":3},{"job":1,"size":4},{"job":2,"size":2}]},{"capacity":6,"parties":[{"job":2,"size":3},{"job":0,"size":3},{"job":1,"size":2},{"job":1,"size":4}]},{"capacity":6,"parties":[{"job":2,"size":4},{"job":1,"size":1},{"job":1,"size":2},{"job":0,"size":1}]},{"capacity":6,"parties":[{"job":1,"size":1},{"job":0,"size":4},{"job":2,"size":2},{"job":0,"size":1}]},{"capacity":5,"parties":[{"job":0,"size":3},{"job":1,"size":2},{"job":2,"size":1},{"job":1,"size":4}]},{"capacity":6,"parties":[{"job":0,"size":2},{"job":1,"size":4},{"job":2,"size":4},{"job":2,"size":2}]}]},
  {"needs":[11,10,9],"docks":[{"capacity":6,"parties":[{"job":0,"size":4},{"job":2,"size":3},{"job":0,"size":1},{"job":1,"size":2}]},{"capacity":6,"parties":[{"job":0,"size":2},{"job":1,"size":4},{"job":2,"size":2},{"job":1,"size":2}]},{"capacity":7,"parties":[{"job":0,"size":1},{"job":1,"size":3},{"job":2,"size":1},{"job":2,"size":2}]},{"capacity":5,"parties":[{"job":1,"size":2},{"job":0,"size":3},{"job":2,"size":2},{"job":1,"size":4}]},{"capacity":6,"parties":[{"job":0,"size":2},{"job":1,"size":2},{"job":2,"size":1},{"job":0,"size":4}]},{"capacity":6,"parties":[{"job":1,"size":3},{"job":0,"size":4},{"job":1,"size":1},{"job":2,"size":4}]}]},
  {"needs":[12,10,13],"docks":[{"capacity":7,"parties":[{"job":1,"size":3},{"job":2,"size":3},{"job":0,"size":2},{"job":2,"size":1}]},{"capacity":7,"parties":[{"job":2,"size":2},{"job":1,"size":2},{"job":0,"size":4},{"job":2,"size":1}]},{"capacity":7,"parties":[{"job":1,"size":2},{"job":2,"size":3},{"job":0,"size":4},{"job":1,"size":4}]},{"capacity":5,"parties":[{"job":0,"size":4},{"job":2,"size":4},{"job":2,"size":3},{"job":1,"size":1}]},{"capacity":5,"parties":[{"job":2,"size":4},{"job":1,"size":3},{"job":2,"size":2},{"job":0,"size":2}]},{"capacity":7,"parties":[{"job":1,"size":4},{"job":0,"size":4},{"job":2,"size":3},{"job":1,"size":1}]}]},
  {"needs":[7,9,9],"docks":[{"capacity":5,"parties":[{"job":2,"size":4},{"job":0,"size":4},{"job":1,"size":4},{"job":0,"size":1}]},{"capacity":7,"parties":[{"job":0,"size":1},{"job":1,"size":1},{"job":2,"size":1},{"job":0,"size":2}]},{"capacity":5,"parties":[{"job":1,"size":1},{"job":2,"size":3},{"job":0,"size":2},{"job":1,"size":3}]},{"capacity":5,"parties":[{"job":2,"size":1},{"job":1,"size":1},{"job":2,"size":2},{"job":0,"size":1}]},{"capacity":6,"parties":[{"job":2,"size":2},{"job":1,"size":1},{"job":0,"size":3},{"job":0,"size":2}]},{"capacity":6,"parties":[{"job":2,"size":3},{"job":1,"size":4},{"job":0,"size":3},{"job":0,"size":4}]}]},
  {"needs":[9,12,9],"docks":[{"capacity":5,"parties":[{"job":2,"size":4},{"job":2,"size":3},{"job":0,"size":1},{"job":1,"size":3}]},{"capacity":6,"parties":[{"job":2,"size":2},{"job":2,"size":1},{"job":1,"size":1},{"job":0,"size":3}]},{"capacity":7,"parties":[{"job":0,"size":1},{"job":1,"size":3},{"job":1,"size":2},{"job":2,"size":4}]},{"capacity":5,"parties":[{"job":1,"size":2},{"job":2,"size":1},{"job":0,"size":4},{"job":0,"size":1}]},{"capacity":5,"parties":[{"job":0,"size":3},{"job":1,"size":2},{"job":1,"size":4},{"job":2,"size":1}]},{"capacity":7,"parties":[{"job":1,"size":3},{"job":1,"size":2},{"job":2,"size":1},{"job":0,"size":3}]}]},
  {"needs":[12,10,8],"docks":[{"capacity":7,"parties":[{"job":2,"size":2},{"job":2,"size":3},{"job":1,"size":4},{"job":0,"size":4}]},{"capacity":7,"parties":[{"job":2,"size":2},{"job":0,"size":4},{"job":1,"size":3},{"job":2,"size":3}]},{"capacity":5,"parties":[{"job":2,"size":4},{"job":1,"size":4},{"job":0,"size":3},{"job":2,"size":1}]},{"capacity":5,"parties":[{"job":0,"size":4},{"job":2,"size":1},{"job":1,"size":3},{"job":0,"size":1}]},{"capacity":7,"parties":[{"job":1,"size":1},{"job":0,"size":1},{"job":1,"size":3},{"job":2,"size":1}]},{"capacity":5,"parties":[{"job":1,"size":4},{"job":0,"size":3},{"job":1,"size":2},{"job":2,"size":1}]}]},
  {"needs":[10,13,9],"docks":[{"capacity":7,"parties":[{"job":1,"size":1},{"job":1,"size":2},{"job":2,"size":2},{"job":0,"size":2}]},{"capacity":5,"parties":[{"job":0,"size":1},{"job":1,"size":2},{"job":2,"size":2},{"job":1,"size":3}]},{"capacity":5,"parties":[{"job":1,"size":4},{"job":0,"size":3},{"job":0,"size":1},{"job":2,"size":3}]},{"capacity":5,"parties":[{"job":0,"size":1},{"job":1,"size":2},{"job":2,"size":1},{"job":1,"size":3}]},{"capacity":7,"parties":[{"job":1,"size":2},{"job":0,"size":4},{"job":2,"size":1},{"job":2,"size":2}]},{"capacity":7,"parties":[{"job":0,"size":4},{"job":2,"size":2},{"job":1,"size":4},{"job":0,"size":3}]}]},
  {"needs":[10,12,16],"docks":[{"capacity":6,"parties":[{"job":1,"size":4},{"job":0,"size":4},{"job":0,"size":2},{"job":2,"size":2}]},{"capacity":6,"parties":[{"job":0,"size":3},{"job":0,"size":1},{"job":1,"size":4},{"job":2,"size":1}]},{"capacity":7,"parties":[{"job":1,"size":4},{"job":1,"size":2},{"job":2,"size":2},{"job":0,"size":3}]},{"capacity":6,"parties":[{"job":2,"size":2},{"job":0,"size":2},{"job":1,"size":3},{"job":2,"size":4}]},{"capacity":7,"parties":[{"job":2,"size":2},{"job":0,"size":3},{"job":1,"size":3},{"job":2,"size":4}]},{"capacity":7,"parties":[{"job":2,"size":3},{"job":0,"size":1},{"job":1,"size":2},{"job":2,"size":4}]}]},
  {"needs":[10,14,11],"docks":[{"capacity":7,"parties":[{"job":1,"size":3},{"job":2,"size":2},{"job":0,"size":2},{"job":0,"size":4}]},{"capacity":5,"parties":[{"job":0,"size":3},{"job":0,"size":2},{"job":2,"size":2},{"job":1,"size":1}]},{"capacity":6,"parties":[{"job":2,"size":4},{"job":0,"size":4},{"job":1,"size":1},{"job":1,"size":3}]},{"capacity":6,"parties":[{"job":2,"size":1},{"job":0,"size":1},{"job":1,"size":4},{"job":1,"size":1}]},{"capacity":6,"parties":[{"job":1,"size":2},{"job":2,"size":4},{"job":0,"size":4},{"job":2,"size":2}]},{"capacity":7,"parties":[{"job":2,"size":3},{"job":0,"size":3},{"job":1,"size":4},{"job":2,"size":2}]}]},
  {"needs":[12,14,12],"docks":[{"capacity":7,"parties":[{"job":2,"size":2},{"job":0,"size":3},{"job":2,"size":3},{"job":1,"size":4}]},{"capacity":6,"parties":[{"job":1,"size":4},{"job":0,"size":2},{"job":2,"size":3},{"job":0,"size":1}]},{"capacity":6,"parties":[{"job":0,"size":1},{"job":0,"size":3},{"job":2,"size":4},{"job":1,"size":4}]},{"capacity":6,"parties":[{"job":0,"size":2},{"job":1,"size":3},{"job":2,"size":3},{"job":2,"size":2}]},{"capacity":7,"parties":[{"job":0,"size":4},{"job":0,"size":3},{"job":1,"size":4},{"job":2,"size":1}]},{"capacity":6,"parties":[{"job":2,"size":3},{"job":0,"size":3},{"job":2,"size":2},{"job":1,"size":1}]}]},
  {"needs":[9,9,13],"docks":[{"capacity":6,"parties":[{"job":1,"size":3},{"job":2,"size":4},{"job":1,"size":1},{"job":0,"size":3}]},{"capacity":7,"parties":[{"job":0,"size":4},{"job":1,"size":1},{"job":2,"size":1},{"job":2,"size":4}]},{"capacity":6,"parties":[{"job":1,"size":3},{"job":2,"size":2},{"job":0,"size":2},{"job":1,"size":1}]},{"capacity":7,"parties":[{"job":0,"size":1},{"job":1,"size":2},{"job":2,"size":1},{"job":0,"size":2}]},{"capacity":7,"parties":[{"job":1,"size":2},{"job":0,"size":2},{"job":2,"size":4},{"job":2,"size":2}]},{"capacity":5,"parties":[{"job":2,"size":4},{"job":2,"size":1},{"job":1,"size":4},{"job":0,"size":4}]}]},
  {"needs":[9,9,14],"docks":[{"capacity":5,"parties":[{"job":2,"size":4},{"job":1,"size":3},{"job":2,"size":1},{"job":0,"size":4}]},{"capacity":6,"parties":[{"job":2,"size":2},{"job":1,"size":1},{"job":0,"size":2},{"job":1,"size":2}]},{"capacity":7,"parties":[{"job":2,"size":3},{"job":1,"size":3},{"job":0,"size":1},{"job":2,"size":2}]},{"capacity":7,"parties":[{"job":0,"size":1},{"job":1,"size":3},{"job":2,"size":4},{"job":1,"size":1}]},{"capacity":5,"parties":[{"job":0,"size":2},{"job":2,"size":3},{"job":1,"size":1},{"job":0,"size":4}]},{"capacity":6,"parties":[{"job":0,"size":2},{"job":2,"size":4},{"job":1,"size":4},{"job":0,"size":4}]}]},
  {"needs":[9,9,10],"docks":[{"capacity":6,"parties":[{"job":2,"size":2},{"job":2,"size":1},{"job":0,"size":3},{"job":1,"size":3}]},{"capacity":5,"parties":[{"job":1,"size":3},{"job":2,"size":3},{"job":0,"size":1},{"job":1,"size":1}]},{"capacity":6,"parties":[{"job":2,"size":3},{"job":1,"size":1},{"job":0,"size":1},{"job":2,"size":2}]},{"capacity":5,"parties":[{"job":2,"size":2},{"job":0,"size":1},{"job":0,"size":3},{"job":1,"size":2}]},{"capacity":6,"parties":[{"job":1,"size":2},{"job":2,"size":1},{"job":2,"size":2},{"job":0,"size":1}]},{"capacity":5,"parties":[{"job":1,"size":4},{"job":2,"size":3},{"job":0,"size":3},{"job":2,"size":1}]}]},
  {"needs":[9,9,14],"docks":[{"capacity":5,"parties":[{"job":2,"size":1},{"job":0,"size":1},{"job":0,"size":3},{"job":1,"size":4}]},{"capacity":6,"parties":[{"job":1,"size":4},{"job":1,"size":1},{"job":2,"size":2},{"job":0,"size":2}]},{"capacity":7,"parties":[{"job":2,"size":1},{"job":2,"size":2},{"job":1,"size":1},{"job":0,"size":3}]},{"capacity":5,"parties":[{"job":2,"size":4},{"job":1,"size":1},{"job":1,"size":2},{"job":0,"size":1}]},{"capacity":5,"parties":[{"job":0,"size":2},{"job":2,"size":3},{"job":2,"size":4},{"job":1,"size":1}]},{"capacity":5,"parties":[{"job":0,"size":2},{"job":1,"size":2},{"job":2,"size":4},{"job":1,"size":3}]}]},
  {"needs":[12,11,13],"docks":[{"capacity":7,"parties":[{"job":2,"size":4},{"job":2,"size":2},{"job":1,"size":1},{"job":0,"size":3}]},{"capacity":5,"parties":[{"job":2,"size":2},{"job":0,"size":2},{"job":1,"size":4},{"job":2,"size":4}]},{"capacity":6,"parties":[{"job":0,"size":4},{"job":2,"size":1},{"job":2,"size":2},{"job":1,"size":4}]},{"capacity":5,"parties":[{"job":1,"size":3},{"job":0,"size":1},{"job":0,"size":4},{"job":2,"size":1}]},{"capacity":6,"parties":[{"job":0,"size":4},{"job":2,"size":4},{"job":1,"size":3},{"job":0,"size":1}]},{"capacity":6,"parties":[{"job":0,"size":1},{"job":1,"size":4},{"job":2,"size":4},{"job":2,"size":1}]}]},
  {"needs":[10,10,16],"docks":[{"capacity":6,"parties":[{"job":1,"size":3},{"job":2,"size":4},{"job":0,"size":1},{"job":1,"size":2}]},{"capacity":6,"parties":[{"job":0,"size":1},{"job":0,"size":4},{"job":1,"size":1},{"job":2,"size":3}]},{"capacity":5,"parties":[{"job":0,"size":3},{"job":2,"size":2},{"job":1,"size":2},{"job":2,"size":4}]},{"capacity":6,"parties":[{"job":0,"size":1},{"job":2,"size":3},{"job":0,"size":3},{"job":1,"size":4}]},{"capacity":5,"parties":[{"job":1,"size":1},{"job":2,"size":4},{"job":0,"size":3},{"job":1,"size":2}]},{"capacity":5,"parties":[{"job":2,"size":3},{"job":0,"size":1},{"job":2,"size":2},{"job":1,"size":1}]}]},
  {"needs":[10,12,11],"docks":[{"capacity":5,"parties":[{"job":1,"size":2},{"job":0,"size":3},{"job":1,"size":4},{"job":2,"size":1}]},{"capacity":5,"parties":[{"job":2,"size":1},{"job":1,"size":1},{"job":0,"size":3},{"job":0,"size":1}]},{"capacity":5,"parties":[{"job":1,"size":3},{"job":1,"size":4},{"job":0,"size":3},{"job":2,"size":2}]},{"capacity":5,"parties":[{"job":0,"size":1},{"job":2,"size":1},{"job":1,"size":3},{"job":0,"size":4}]},{"capacity":5,"parties":[{"job":1,"size":3},{"job":2,"size":4},{"job":1,"size":2},{"job":0,"size":2}]},{"capacity":7,"parties":[{"job":2,"size":3},{"job":1,"size":4},{"job":0,"size":1},{"job":1,"size":2}]}]},
  {"needs":[9,10,15],"docks":[{"capacity":7,"parties":[{"job":2,"size":2},{"job":2,"size":1},{"job":1,"size":3},{"job":0,"size":4}]},{"capacity":5,"parties":[{"job":0,"size":1},{"job":0,"size":2},{"job":2,"size":4},{"job":1,"size":3}]},{"capacity":6,"parties":[{"job":0,"size":4},{"job":1,"size":4},{"job":2,"size":3},{"job":2,"size":2}]},{"capacity":5,"parties":[{"job":0,"size":4},{"job":1,"size":4},{"job":0,"size":1},{"job":2,"size":3}]},{"capacity":6,"parties":[{"job":1,"size":1},{"job":0,"size":1},{"job":2,"size":3},{"job":0,"size":2}]},{"capacity":6,"parties":[{"job":0,"size":1},{"job":1,"size":2},{"job":1,"size":1},{"job":2,"size":3}]}]},
  {"needs":[13,13,13],"docks":[{"capacity":6,"parties":[{"job":1,"size":1},{"job":2,"size":4},{"job":0,"size":2},{"job":2,"size":1}]},{"capacity":7,"parties":[{"job":0,"size":4},{"job":2,"size":4},{"job":1,"size":4},{"job":2,"size":2}]},{"capacity":5,"parties":[{"job":2,"size":3},{"job":1,"size":2},{"job":0,"size":4},{"job":0,"size":1}]},{"capacity":7,"parties":[{"job":1,"size":3},{"job":0,"size":2},{"job":1,"size":1},{"job":2,"size":4}]},{"capacity":5,"parties":[{"job":1,"size":4},{"job":0,"size":1},{"job":2,"size":1},{"job":2,"size":3}]},{"capacity":6,"parties":[{"job":2,"size":1},{"job":1,"size":4},{"job":0,"size":3},{"job":0,"size":1}]}]},
  {"needs":[14,12,13],"docks":[{"capacity":7,"parties":[{"job":0,"size":3},{"job":0,"size":4},{"job":2,"size":4},{"job":1,"size":2}]},{"capacity":7,"parties":[{"job":2,"size":4},{"job":1,"size":1},{"job":0,"size":4},{"job":2,"size":2}]},{"capacity":6,"parties":[{"job":1,"size":2},{"job":2,"size":1},{"job":1,"size":3},{"job":0,"size":4}]},{"capacity":6,"parties":[{"job":1,"size":1},{"job":2,"size":4},{"job":0,"size":1},{"job":1,"size":3}]},{"capacity":6,"parties":[{"job":2,"size":4},{"job":1,"size":2},{"job":0,"size":4},{"job":0,"size":3}]},{"capacity":6,"parties":[{"job":0,"size":4},{"job":2,"size":2},{"job":1,"size":2},{"job":1,"size":4}]}]},
  {"needs":[14,13,11],"docks":[{"capacity":7,"parties":[{"job":2,"size":1},{"job":0,"size":1},{"job":0,"size":2},{"job":1,"size":3}]},{"capacity":7,"parties":[{"job":0,"size":2},{"job":1,"size":3},{"job":2,"size":2},{"job":0,"size":4}]},{"capacity":6,"parties":[{"job":0,"size":2},{"job":1,"size":2},{"job":2,"size":2},{"job":0,"size":4}]},{"capacity":7,"parties":[{"job":1,"size":3},{"job":1,"size":1},{"job":0,"size":4},{"job":2,"size":2}]},{"capacity":5,"parties":[{"job":1,"size":4},{"job":2,"size":3},{"job":0,"size":2},{"job":2,"size":2}]},{"capacity":7,"parties":[{"job":0,"size":2},{"job":2,"size":1},{"job":2,"size":4},{"job":1,"size":4}]}]},
  {"needs":[18,15,7],"docks":[{"capacity":6,"parties":[{"job":0,"size":2},{"job":1,"size":4},{"job":0,"size":1},{"job":2,"size":2}]},{"capacity":7,"parties":[{"job":0,"size":4},{"job":2,"size":2},{"job":1,"size":4},{"job":2,"size":1}]},{"capacity":7,"parties":[{"job":1,"size":2},{"job":2,"size":1},{"job":1,"size":3},{"job":0,"size":4}]},{"capacity":7,"parties":[{"job":1,"size":1},{"job":0,"size":4},{"job":2,"size":1},{"job":0,"size":3}]},{"capacity":5,"parties":[{"job":0,"size":4},{"job":2,"size":2},{"job":0,"size":3},{"job":1,"size":1}]},{"capacity":7,"parties":[{"job":0,"size":1},{"job":1,"size":4},{"job":2,"size":3},{"job":0,"size":2}]}]},
  // Second chapter. Preserve the original save indices.
  {"needs":[5,14,5],"docks":[{"capacity":4,"parties":[{"job":1,"size":4},{"job":0,"size":1},{"job":2,"size":2},{"job":1,"size":2}]},{"capacity":4,"parties":[{"job":1,"size":2},{"job":2,"size":1},{"job":1,"size":3},{"job":1,"size":1}]},{"capacity":4,"parties":[{"job":1,"size":1},{"job":2,"size":3},{"job":0,"size":4},{"job":1,"size":3}]},{"capacity":4,"parties":[{"job":2,"size":2},{"job":2,"size":1},{"job":2,"size":3},{"job":1,"size":3}]},{"capacity":6,"parties":[{"job":1,"size":3},{"job":2,"size":1},{"job":1,"size":1},{"job":0,"size":1}]},{"capacity":6,"parties":[{"job":1,"size":2},{"job":2,"size":2},{"job":1,"size":1},{"job":2,"size":3}]}]},
  {"needs":[14,10,7],"docks":[{"capacity":4,"parties":[{"job":1,"size":2},{"job":2,"size":2},{"job":2,"size":4},{"job":0,"size":1}]},{"capacity":6,"parties":[{"job":0,"size":2},{"job":0,"size":3},{"job":0,"size":4},{"job":2,"size":2}]},{"capacity":6,"parties":[{"job":1,"size":2},{"job":2,"size":4},{"job":2,"size":2},{"job":1,"size":3}]},{"capacity":4,"parties":[{"job":0,"size":3},{"job":1,"size":1},{"job":1,"size":4},{"job":0,"size":4}]},{"capacity":6,"parties":[{"job":1,"size":4},{"job":0,"size":4},{"job":1,"size":3},{"job":0,"size":2}]},{"capacity":6,"parties":[{"job":1,"size":4},{"job":2,"size":2},{"job":0,"size":1},{"job":1,"size":3}]}]},
  {"needs":[5,12,12],"docks":[{"capacity":6,"parties":[{"job":0,"size":4},{"job":2,"size":1},{"job":1,"size":4},{"job":1,"size":2}]},{"capacity":6,"parties":[{"job":0,"size":1},{"job":1,"size":4},{"job":1,"size":3},{"job":1,"size":2}]},{"capacity":5,"parties":[{"job":1,"size":2},{"job":2,"size":3},{"job":1,"size":3},{"job":0,"size":1}]},{"capacity":5,"parties":[{"job":1,"size":2},{"job":0,"size":2},{"job":2,"size":3},{"job":2,"size":2}]},{"capacity":4,"parties":[{"job":1,"size":1},{"job":0,"size":4},{"job":1,"size":2},{"job":2,"size":3}]},{"capacity":4,"parties":[{"job":0,"size":4},{"job":2,"size":2},{"job":2,"size":4},{"job":1,"size":2}]}]},
  {"needs":[9,13,11],"docks":[{"capacity":5,"parties":[{"job":0,"size":3},{"job":2,"size":2},{"job":2,"size":3},{"job":1,"size":2}]},{"capacity":6,"parties":[{"job":1,"size":4},{"job":1,"size":3},{"job":0,"size":2},{"job":1,"size":1}]},{"capacity":5,"parties":[{"job":2,"size":1},{"job":2,"size":3},{"job":1,"size":1},{"job":1,"size":2}]},{"capacity":4,"parties":[{"job":2,"size":3},{"job":0,"size":2},{"job":1,"size":3},{"job":1,"size":4}]},{"capacity":6,"parties":[{"job":2,"size":4},{"job":2,"size":2},{"job":1,"size":1},{"job":1,"size":3}]},{"capacity":6,"parties":[{"job":0,"size":2},{"job":2,"size":3},{"job":1,"size":4},{"job":2,"size":1}]}]},
  {"needs":[8,9,9],"docks":[{"capacity":5,"parties":[{"job":1,"size":3},{"job":1,"size":1},{"job":2,"size":1},{"job":0,"size":2}]},{"capacity":5,"parties":[{"job":2,"size":4},{"job":2,"size":3},{"job":2,"size":1},{"job":0,"size":4}]},{"capacity":6,"parties":[{"job":2,"size":2},{"job":2,"size":1},{"job":1,"size":3},{"job":0,"size":1}]},{"capacity":4,"parties":[{"job":2,"size":2},{"job":0,"size":2},{"job":1,"size":2},{"job":2,"size":1}]},{"capacity":4,"parties":[{"job":0,"size":2},{"job":2,"size":4},{"job":0,"size":3},{"job":2,"size":3}]},{"capacity":4,"parties":[{"job":2,"size":2},{"job":1,"size":4},{"job":0,"size":2},{"job":0,"size":1}]}]},
  {"needs":[12,10,5],"docks":[{"capacity":6,"parties":[{"job":1,"size":3},{"job":2,"size":2},{"job":1,"size":2},{"job":0,"size":2}]},{"capacity":4,"parties":[{"job":0,"size":1},{"job":0,"size":3},{"job":1,"size":3},{"job":2,"size":3}]},{"capacity":6,"parties":[{"job":0,"size":4},{"job":2,"size":1},{"job":1,"size":3},{"job":1,"size":2}]},{"capacity":6,"parties":[{"job":1,"size":3},{"job":1,"size":2},{"job":0,"size":3},{"job":0,"size":2}]},{"capacity":4,"parties":[{"job":0,"size":1},{"job":1,"size":2},{"job":2,"size":1},{"job":1,"size":4}]},{"capacity":4,"parties":[{"job":0,"size":2},{"job":2,"size":4},{"job":0,"size":4},{"job":1,"size":3}]}]},
  {"needs":[7,6,16],"docks":[{"capacity":6,"parties":[{"job":2,"size":3},{"job":1,"size":1},{"job":2,"size":1},{"job":0,"size":3}]},{"capacity":4,"parties":[{"job":0,"size":1},{"job":0,"size":2},{"job":1,"size":3},{"job":2,"size":1}]},{"capacity":4,"parties":[{"job":0,"size":4},{"job":2,"size":4},{"job":1,"size":3},{"job":0,"size":1}]},{"capacity":6,"parties":[{"job":1,"size":3},{"job":2,"size":3},{"job":0,"size":1},{"job":0,"size":2}]},{"capacity":6,"parties":[{"job":0,"size":1},{"job":2,"size":3},{"job":1,"size":1},{"job":0,"size":3}]},{"capacity":4,"parties":[{"job":2,"size":1},{"job":0,"size":3},{"job":1,"size":4},{"job":2,"size":4}]}]},
  {"needs":[7,11,11],"docks":[{"capacity":4,"parties":[{"job":0,"size":3},{"job":1,"size":1},{"job":2,"size":2},{"job":1,"size":4}]},{"capacity":5,"parties":[{"job":0,"size":3},{"job":1,"size":3},{"job":1,"size":1},{"job":2,"size":3}]},{"capacity":6,"parties":[{"job":1,"size":4},{"job":0,"size":1},{"job":0,"size":3},{"job":1,"size":3}]},{"capacity":5,"parties":[{"job":1,"size":2},{"job":2,"size":4},{"job":0,"size":2},{"job":0,"size":1}]},{"capacity":5,"parties":[{"job":2,"size":1},{"job":1,"size":2},{"job":1,"size":1},{"job":0,"size":2}]},{"capacity":6,"parties":[{"job":2,"size":1},{"job":2,"size":3},{"job":2,"size":4},{"job":2,"size":2}]}]},
  {"needs":[8,5,15],"docks":[{"capacity":4,"parties":[{"job":0,"size":1},{"job":0,"size":3},{"job":2,"size":2},{"job":2,"size":4}]},{"capacity":4,"parties":[{"job":0,"size":1},{"job":1,"size":3},{"job":2,"size":2},{"job":0,"size":4}]},{"capacity":5,"parties":[{"job":1,"size":4},{"job":2,"size":1},{"job":2,"size":4},{"job":1,"size":2}]},{"capacity":4,"parties":[{"job":0,"size":3},{"job":1,"size":1},{"job":2,"size":4},{"job":2,"size":2}]},{"capacity":5,"parties":[{"job":0,"size":2},{"job":1,"size":4},{"job":1,"size":2},{"job":0,"size":3}]},{"capacity":5,"parties":[{"job":1,"size":3},{"job":2,"size":4},{"job":1,"size":2},{"job":2,"size":1}]}]},
  {"needs":[18,5,5],"docks":[{"capacity":6,"parties":[{"job":1,"size":1},{"job":2,"size":2},{"job":2,"size":1},{"job":0,"size":3}]},{"capacity":4,"parties":[{"job":0,"size":3},{"job":0,"size":1},{"job":2,"size":2},{"job":2,"size":3}]},{"capacity":6,"parties":[{"job":2,"size":2},{"job":1,"size":2},{"job":2,"size":3},{"job":2,"size":4}]},{"capacity":6,"parties":[{"job":0,"size":1},{"job":0,"size":4},{"job":2,"size":2},{"job":0,"size":3}]},{"capacity":4,"parties":[{"job":0,"size":1},{"job":0,"size":2},{"job":1,"size":1},{"job":0,"size":4}]},{"capacity":4,"parties":[{"job":0,"size":2},{"job":1,"size":2},{"job":2,"size":2},{"job":2,"size":1}]}]},
  {"needs":[5,18,6],"docks":[{"capacity":6,"parties":[{"job":1,"size":1},{"job":2,"size":1},{"job":0,"size":1},{"job":1,"size":4}]},{"capacity":6,"parties":[{"job":0,"size":4},{"job":2,"size":4},{"job":2,"size":3},{"job":1,"size":3}]},{"capacity":4,"parties":[{"job":2,"size":2},{"job":1,"size":1},{"job":1,"size":3},{"job":0,"size":4}]},{"capacity":5,"parties":[{"job":0,"size":4},{"job":1,"size":1},{"job":2,"size":3},{"job":1,"size":4}]},{"capacity":4,"parties":[{"job":0,"size":4},{"job":0,"size":3},{"job":1,"size":2},{"job":1,"size":4}]},{"capacity":6,"parties":[{"job":0,"size":2},{"job":1,"size":4},{"job":2,"size":1},{"job":0,"size":4}]}]},
  {"needs":[7,15,7],"docks":[{"capacity":6,"parties":[{"job":2,"size":1},{"job":0,"size":4},{"job":1,"size":3},{"job":1,"size":1}]},{"capacity":4,"parties":[{"job":1,"size":4},{"job":1,"size":3},{"job":0,"size":1},{"job":2,"size":1}]},{"capacity":4,"parties":[{"job":0,"size":2},{"job":1,"size":2},{"job":2,"size":2},{"job":1,"size":4}]},{"capacity":4,"parties":[{"job":0,"size":4},{"job":0,"size":1},{"job":2,"size":2},{"job":2,"size":1}]},{"capacity":6,"parties":[{"job":2,"size":4},{"job":1,"size":3},{"job":0,"size":1},{"job":2,"size":3}]},{"capacity":4,"parties":[{"job":2,"size":3},{"job":0,"size":2},{"job":1,"size":3},{"job":0,"size":4}]}]},
]
