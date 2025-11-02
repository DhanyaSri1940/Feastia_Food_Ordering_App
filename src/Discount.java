package src;

public class Discount {
    private static Discount instance = null;
    private boolean firstOrder = true;

    private Discount() {
    }

    public static Discount getInstance() {
        if (instance == null) {
            instance = new Discount();
        }
        return instance;
    }

    public int applyDiscount(int originalPrice) {
        if (firstOrder) {
            firstOrder = false;
            int discountedPrice = originalPrice - 10;
            System.out.println("Discount applied: Rs.10 OFF on your first order!");
            return discountedPrice;
        } else {
            return originalPrice;
        }
    }
}
