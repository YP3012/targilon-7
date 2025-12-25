# targilon-7

# example1:
1 and 4 are sync so run immediately.
Promise.then is a microtask runs after sync finishes.
setTimeout is a macrotask runs after microtasks. 

# example2:
The outer Promise.then runs before timers prints 2.
Inside it:
a timer for 3 (macrotask)
a microtask for 4
Microtask 4 runs before any timer.
Then timers run in order: first 1 (already scheduled), then 3.

# example3:
demo() starts immediately until the first await.
Each await yields back to the event loop and resumes in a microtask.

# example4:
Promise executor runs immediately 2 prints before the await continues.
After resolve, continuation of level3 is microtask 3.
Then level2 continues 5.
Then level1 continues 7.

# example5:
level1 does not await level2, so it prints 7 immediately after calling it.
level2 is paused at await level3() until level3 finishes its microtask continuation (3), then prints 5.

## Running
cd mynews
npm install
node app.js

## API
GET    /articles
GET    /articles/:id
POST   /articles
PATCH  /articles/:id
DELETE /articles/:id

## Testing
All endpoints tested with curl.
