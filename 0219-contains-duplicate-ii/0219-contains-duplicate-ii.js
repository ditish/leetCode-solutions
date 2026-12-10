/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */

var containsNearbyDuplicate = function(nums, k) {
    let duplicate = new Set();

    for (let i = 0; i < nums.length; i++) {
        if (duplicate.has(nums[i])) {
            return true;
        }

        duplicate.add(nums[i]);

        if (duplicate.size > k) {
            duplicate.delete(nums[i - k]);
        }
    }

    return false;
};
// Complexity
// - Time: \(O(n)\)
// - Space: \(O(\min(n,k))\)