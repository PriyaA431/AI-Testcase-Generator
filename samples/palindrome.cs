class strpalindrome
{
    static void Main()
    {
        string input = "gadag";
        bool isPalindrome = IsPalindrome(input);
       
        if (isPalindrome)
        {
            Console.WriteLine("The string \"" + input + "\" is a palindrome.");
        }
        else
        {
            Console.WriteLine("The string \"" + input + "\" is not a palindrome.");
        }
    }
 
    static bool IsPalindrome(string input)
    {
        char[] charArray = input.ToCharArray();
 
        Array.Reverse(charArray);
 
        string reversedString = new string(charArray);
 
        return input.Equals(reversedString, StringComparison.OrdinalIgnoreCase);
    }
}
 
 
 