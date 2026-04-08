
public class Fibonacci {

    public static int fibonacci(int n) {
        if (n <= 1) {
            return n; 
        } else {
            int a = 0, b = 1, c;
            for (int i = 2; i <= n; i++) {
                c = a + b;  
                a = b;     
                b = c;      
            }
            return b;  
        }
    }
}