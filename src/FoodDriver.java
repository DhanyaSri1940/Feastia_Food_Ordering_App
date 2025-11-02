package src;

import java.util.Scanner;

class Order {
    String customerName;
    String item;
    double price;
    double discountPercent;
    double finalPrice;

    public Order(String customerName, String item, double price, double discountPercent) {
        this.customerName = customerName;
        this.item = item;
        this.price = price;
        this.discountPercent = discountPercent;
        this.finalPrice = price - (price * discountPercent / 100);
    }
}

public class FoodDriver {
    private static final String ADMIN_USERNAME = "dhanya";
    private static final String ADMIN_PASSWORD = "sds";
    private static Order[] orders = new Order[10]; // max 10 orders
    private static int orderCount = 0;

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean running = true;

        while (running) {
            System.out.println("\n=== Welcome to the Food Ordering App ===");
            System.out.println("1. Place Order");
            System.out.println("2. Admin Panel");
            System.out.println("3. Exit");
            System.out.print("Enter your choice: ");
            int choice = sc.nextInt();
            sc.nextLine(); // consume newline

            switch (choice) {
                case 1:
                    placeOrder(sc);
                    break;
                case 2:
                    adminLogin(sc);
                    break;
                case 3:
                    running = false;
                    System.out.println("Thank you! Visit again.");
                    break;
                default:
                    System.out.println("Invalid choice. Try again.");
            }
        }
        sc.close();
    }

    private static void placeOrder(Scanner sc) {
        boolean continueOrdering = true;

        // Ask for user's name before ordering
        System.out.print("\nEnter your name: ");
        String customerName = sc.nextLine();

        while (continueOrdering) {
            Food product = null;
            String item = "";
            double price = 0;
            double discountPercent = 0;

            System.out.println("\nChoose category:");
            System.out.println("1. South Indian");
            System.out.println("2. North Indian");
            System.out.println("3. Dessert");
            System.out.print("Enter your choice (1-3): ");
            int categoryChoice = sc.nextInt();
            sc.nextLine();

            switch (categoryChoice) {
                case 1:
                    discountPercent = 5;
                    product = new SouthIndian();
                    System.out.println("Select South Indian Dish:");
                    System.out.println("1. Idli (₹50)\n2. Masala Dosa (₹120)\n3. Bisi Bele Bath (₹100)\n4. Pongal (₹60)\n5. Vada (₹55)\n6. Upma (₹65)");
                    System.out.print("Enter your choice (1-6): ");
                    int siChoice = sc.nextInt();
                    sc.nextLine();
                    switch (siChoice) {
                        case 1: item = "Idli"; price = 50; break;
                        case 2: item = "Masala Dosa"; price = 120; break;
                        case 3: item = "Bisi Bele Bath"; price = 100; break;
                        case 4: item = "Pongal"; price = 60; break;
                        case 5: item = "Vada"; price = 55; break;
                        case 6: item = "Upma"; price = 65; break;
                        default:
                            System.out.println("Invalid dish. Try again.");
                            continue;
                    }
                    break;

                case 2:
                    discountPercent = 8;
                    product = new NorthIndian();
                    System.out.println("Select North Indian Dish:");
                    System.out.println("1. Naan (₹90)\n2. Roti (₹70)\n3. Paneer Butter Masala (₹150)\n4. Chole Bhature (₹180)\n5. Dal Makhani (₹170)\n6. Aloo Paratha (₹95)");
                    System.out.print("Enter your choice (1-6): ");
                    int niChoice = sc.nextInt();
                    sc.nextLine();
                    switch (niChoice) {
                        case 1: item = "Naan"; price = 90; break;
                        case 2: item = "Roti"; price = 70; break;
                        case 3: item = "Paneer Butter Masala"; price = 150; break;
                        case 4: item = "Chole Bhature"; price = 180; break;
                        case 5: item = "Dal Makhani"; price = 170; break;
                        case 6: item = "Aloo Paratha"; price = 95; break;
                        default:
                            System.out.println("Invalid dish. Try again.");
                            continue;
                    }
                    break;

                case 3:
                    discountPercent = 10;
                    product = new Dessert();
                    System.out.println("Select Dessert:");
                    System.out.println("1. Lassi (₹45)\n2. Cold Coffee (₹70)\n3. Gulab Jamun (₹75)");
                    System.out.print("Enter your choice (1-3): ");
                    int dChoice = sc.nextInt();
                    sc.nextLine();
                    if (dChoice == 1) {
                        System.out.println("Choose Lassi Type:");
                        System.out.println("1. Sweet\n2. Salted\n3. Mango");
                        System.out.print("Enter your choice (1-3): ");
                        int lassiType = sc.nextInt();
                        sc.nextLine();
                        switch (lassiType) {
                            case 1: item = "Sweet Lassi"; price = 45; break;
                            case 2: item = "Salted Lassi"; price = 50; break;
                            case 3: item = "Mango Lassi"; price = 60; break;
                            default:
                                System.out.println("Invalid Lassi type. Try again.");
                                continue;
                        }
                    } else {
                        switch (dChoice) {
                            case 2: item = "Cold Coffee"; price = 70; break;
                            case 3: item = "Gulab Jamun"; price = 75; break;
                            default:
                                System.out.println("Invalid dessert. Try again.");
                                continue;
                        }
                    }
                    break;

                default:
                    System.out.println("Invalid category. Try again.");
                    continue;
            }

            // Payment
            System.out.println("\nSelect Payment Method:");
            System.out.println("1. UPI\n2. Cash on Delivery");
            System.out.print("Enter your choice (1 or 2): ");
            int paymentChoice = sc.nextInt();
            sc.nextLine();

            System.out.println("\n============ Order Summary ===========\n");
            product.orderFood(item);
            System.out.println("Price: ₹" + price);
            System.out.println("Discount: " + discountPercent + "%");
            System.out.println("Final Price: ₹" + (price - (price * discountPercent / 100)));

            switch (paymentChoice) {
                case 1: System.out.println("Payment Mode: UPI"); break;
                case 2: System.out.println("Payment Mode: Cash on Delivery"); break;
                default: System.out.println("Invalid Payment Method. Defaulting to Cash on Delivery.");
            }
            System.out.println("Ordered by: " + customerName);
            System.out.println("\n======== End of Order Summary =========\n");

            // Store order object
            if (orderCount < orders.length) {
                orders[orderCount++] = new Order(customerName, item, price, discountPercent);
            } else {
                System.out.println("Order list is full! Cannot add more.");
            }

            System.out.println("\nWould you like to order again?");
            System.out.println("1. Yes\n2. No (Exit to Main Menu)");
            System.out.print("Enter your choice: ");
            int again = sc.nextInt();
            sc.nextLine();
            if (again != 1) {
                continueOrdering = false;
            }
        }
    }

    private static void adminLogin(Scanner sc) {
        while (true) {
            System.out.print("Enter Admin Username: ");
            String username = sc.nextLine();

            if (!username.equals(ADMIN_USERNAME)) {
                System.err.println("Access Denied! Username is incorrect.\n");
                continue;
            }

            System.out.print("Enter Admin Password: ");
            String password = sc.nextLine();

            if (password.equals(ADMIN_PASSWORD)) {
                System.out.println("Access Granted!\n");

                boolean adminRunning = true;
                while (adminRunning) {
                    System.out.println("=== Admin Panel ===");
                    System.out.println("1. View Orders");
                    System.out.println("2. Exit to Main Menu");
                    System.out.print("Enter your choice: ");
                    int adminChoice = sc.nextInt();
                    sc.nextLine(); // consume newline

                    switch (adminChoice) {
                        case 1:
                            showOrders();
                            break;
                        case 2:
                            adminRunning = false;
                            break;
                        default:
                            System.out.println("Invalid choice. Try again.");
                    }
                }
                break;
            } else {
                System.err.println("Access Denied! Password is incorrect.\n");
            }
        }
    }

    private static void showOrders() {
        if (orderCount == 0) {
        	System.out.println();
            System.out.println("No orders placed yet.");
            System.out.println();
        } else {
            System.out.println("\n=== Order List ===");
            System.out.printf("%-5s %-15s %-25s %-10s %-10s %-12s\n", "No", "Name", "Item", "Price", "Discount", "Final Price");
            System.out.println("-------------------------------------------------------------------------------");
            for (int i = 0; i < orderCount; i++) {
                Order o = orders[i];
                System.out.printf("%-5d %-15s %-25s ₹%-9.2f %-9.1f ₹%-10.2f\n",
                        (i + 1), o.customerName, o.item, o.price, o.discountPercent, o.finalPrice);
                System.out.println();
            }
            System.out.println("=== End of Order List ===");
            System.out.println();
        }
    }
}
