/**
 * @param {number[]} nums
 * @return {number}
 */
// var maxSubArray = function(nums) {
//     let maxmsum = -Infinity;
//     for( let i = 0; i<nums.length;i++){
//         let currentsum = 0;
//         for (let j =i ;j<nums.length;j++){
//             currentsum +=nums[j];
//             maxmsum = Math.max(maxmsum,currentsum);
//         }
//     }
//     return maxmsum;
// };


var maxSubArray = function(nums) {
    let currentSum = nums[0];
    let maxSum = nums[0];

    for (let i = 1; i < nums.length; i++) {

        currentSum = Math.max(nums[i], currentSum + nums[i]);

        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
};


