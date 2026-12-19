/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(nums) {
    let n = nums.length;
   let ans = new Array(n);
   let prefix = 1;
   for(i =0;i<n;i++){
   ans[i]= prefix;
   prefix *= nums[i];
   }
   let suffix = 1;
   for(i=n-1;i>=0;i--){
    ans[i]*=suffix;
    suffix *= nums[i];
   }
 
   return ans
        
    }
//     The logic is:
// 1. Calculate Prefix Product: Product of all elements on the left of the current index.
// 2. Calculate Suffix Product: Product of all elements on the right of the current index.
// 3. Multiply Prefix × Suffix: This gives the answer for each index.
