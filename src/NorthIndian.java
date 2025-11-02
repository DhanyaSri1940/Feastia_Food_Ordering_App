package src;

public class NorthIndian implements Food {
    private String type;

    public void setType(String type) {
        this.type = type;
    }

    private String capitalize(String str) {
        if (str == null || str.length() == 0) return str;
        return str.substring(0, 1).toUpperCase() + str.substring(1);
    }

    @Override
    public void orderFood(String itemName) {
        setType(itemName.toLowerCase());
        Discount discount = Discount.getInstance();

        int price = 0;
        boolean valid = true;

        switch (type) {
            case "naan": price = 90; break;
            case "roti": price = 70; break;
            case "paneer butter masala": price = 150; break;
            case "chole bhature": price = 180; break;
            case "dal makhani": price = 170; break;
            case "aloo paratha": price = 95; break;
            default:
                System.out.println("North Indian food not available. Please select a valid option.");
                valid = false;
        }

        if (valid) {
            int finalPrice = discount.applyDiscount(price);
            System.out.println("You selected " + capitalize(type) + " - Rs." + finalPrice);
        }
    }
}
