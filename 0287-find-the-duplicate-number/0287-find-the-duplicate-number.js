/**
 * @param {number[]} nums
 * @return {number}
 */
// var findDuplicate = function(nums) {
   
//     let New = new Set();
//     for ( let i =0;i<nums.length;i++){

// if(New.has(nums[i])){
//     return nums[i]
// }
// New.add(nums[i])
//     } 

// };
 // optimal solution 
 var findDuplicate = function(nums){
    let slow = nums[0];
    let fast = nums[0];
    while ( true){
        slow = nums[slow];
        fast = nums[nums[fast]];
        if(slow === fast ){
            break;
        }
    }
    slow = nums[0];
    while(slow != fast)
    {
     slow = nums[slow];
     fast = nums[fast];
    }
    return slow;
 }
//  time complexity = O(n);
//  space complexity = O(n);
//  . Two phases of Floyd's algorithm
// Phase 1
// Cycle detection / Intersection point
// - Slow moves 1 step.
// - Fast moves 2 steps.
// - They meet inside the cycle.

// Phase 2
// Find cycle entrance
// - Reset slow to the starting point.
// - Keep fast at the intersection.
// - Move both one step at a time.
// - Their next meeting point is the cycle entrance.