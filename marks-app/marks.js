// Returns the average of a list of marks.
// NOTE: This has an intentional bug (i starts at 1 instead of 0) for student exercises!
export function average(marks) {
  let total = 0;
  for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];
  }
  return total / marks.length;
}
