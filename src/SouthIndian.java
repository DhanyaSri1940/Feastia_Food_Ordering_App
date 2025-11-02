package src;

public class SouthIndian implements Food {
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
            case "idli": price = 50; break;
            case "masala dosa": price = 80; break;
            case "bisi bele bath": price = 100; break;
            case "pongal": price = 60; break;
            case "vada": price = 55; break;
            case "upma": price = 65; break;
            default:
                System.out.println("South Indian food not available. Please select a valid option.");
                valid = false;
        }

        if (valid) {
            int finalPrice = discount.applyDiscount(price);
            System.out.println("You selected " + capitalize(type) + " - Rs." + finalPrice);
        }
    }
}
