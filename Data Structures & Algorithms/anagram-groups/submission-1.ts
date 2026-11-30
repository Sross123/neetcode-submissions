class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        // Step1: ek new map banaya
        const map = new Map<string, string[]>();

        for(const word of strs){
            // Step 2: Word ko sort karke key banao ("eat" -> "aet")
            const key = word.split('').sort().join('');

            // Step 3: Agar ye key map mein nahi hai, toh khaali array bana do
            if(!map.has(key)){
                map.set(key, []);
            }
            
            // Step 4: Asli word ko us key ke array mein push kar do
            map.get(key)!.push(word)
        }        

        // Step 5: Map ki saari values (groups) ko array mein return kar do
        return Array.from(map.values());
    }
}
