/**
 * Goal:
 * - Recive an input of notifications: array of objects.
 *   - Notification structure:
 *     {
 *        id: number,
 *        type: string,
 *        message: string,
 *        timestamp: number,
 *     }
 *
 * - Write a method that takes a limit parameter: number
 * - This method is to return an object that returns the
 *   given limit of each type sorted by the most recent timestamp.
 * - The function should return the data in a foramt that is easy
 *   for a react component to render (iterable object, unique id for key. )
 *
 *   Ex: limit = 2
 *   {
 *      comment: [{}, {}],
 *      like: [{}, {}]
 *   }
 *
 */

/* ==== NOTE  ==== 
  This solution can be further optimized using a min-heap if the 'limit'
  argument is incredibly large or unbounded. 

  We can practice that at a later time, but good to know. 

*/

const sampleInput = [
  {
    id: "1",
    action: "comment",
    message: "Nice post!",
    timestamp: 1700000100000,
  },
  {
    id: "2",
    action: "like",
    message: "User A liked your post",
    timestamp: 1700000200000,
  },
  {
    id: "3",
    action: "follow",
    message: "User C followed you",
    timestamp: 1700000500000,
  },
  { id: "4", action: "comment", message: "I agree", timestamp: 1700000300000 },
  {
    id: "5",
    action: "like",
    message: "User B liked your post",
    timestamp: 1700000400000,
  },
  {
    id: "6",
    action: "comment",
    message: "Thanks for sharing",
    timestamp: 1699990000000,
  },
  {
    id: "7",
    action: "follow",
    message: "User D followed you",
    timestamp: 1699995000000,
  },
  {
    id: "8",
    action: "mention",
    message: "User E mentioned you",
    timestamp: 1700000600000,
  },
  {
    id: "9",
    action: "mention",
    message: "User F mentioned you",
    timestamp: 1700000205000,
  },
  {
    id: "10",
    action: "like",
    message: "User G liked your post",
    timestamp: 1699980000000,
  },
];

/**
 * Represents an incoming notification
 */
interface Notifications {
  id: string;
  action: string;
  message: string;
  timestamp: number;
}

/**
 *
 * A function that takes in two parameters:
 * @param notificationsArray - the array of incoming notifications
 * @param limit - the number of notifications to return for each type
 */
const aggregateNotifications = (
  notificationsArray: Notifications[],
  limit: number,
) => {
  // Start with an empty object (reduce) as our return skeleton
  // If we encounter a new noti (noti = notification) type, add that as a key in our object
  // If we encounter an noti type we already have:

  // O(n)
  const sortedByAction = notificationsArray.reduce<
    Record<string, Notifications[]>
  >((acc, cur) => {
    const { action } = cur;

    // If we have a new 'action' key:
    if (!acc[action]) {
      acc[action] = [cur];
      return acc;
    }
    // Access the current array
    const list = acc[action];

    let inserted = false;

    for (let i = 0; i < list.length; i++) {
      if (cur.timestamp > list[i].timestamp) {
        list.splice(i, 0, cur);
        inserted = true;
        break;
      }
    }

    if (!inserted) {
      list.push(cur);
    }

    if (list.length > limit) {
      list.pop();
    }

    return acc;
  }, {});

  return sortedByAction;
};

console.log(aggregateNotifications(sampleInput, 1));
