package src;

public class Dessert implements Food {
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
            case "sweet lassi":
            case "salted lassi":
            case "mango lassi":
                price = 45;
                break;
            case "cold coffee":
                price = 70;
                break;
            case "gulab jamun":
                price = 75;
                break;
            default:
                System.out.println("Dessert not available. Please select a dessert listed in the menu.");
                valid = false;
        }

        if (valid) {
            int finalPrice = discount.applyDiscount(price);
            System.out.println("You selected " + capitalize(type) + " - Rs." + finalPrice);
        }
    }
}
