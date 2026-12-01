class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs: string[]): string {
        let ans = "";
        const firstWord = strs[0];

        for(let i = 0; i < firstWord.length; i++){
            let currentChar = firstWord[i];

            for(let j = 1; j < strs.length; j++){
                if(i >= strs[j].length || strs[j][i] !== currentChar){
                    return ans;
                }
            }
            ans = ans + currentChar;
        }
        return ans;
    }
}
