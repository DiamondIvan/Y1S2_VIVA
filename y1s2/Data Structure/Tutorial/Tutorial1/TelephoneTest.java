package Tutorial.Tutorial1;

public class TelephoneTest {
    public static void main(String[] args) {

        Telephone phonearray[] = new Telephone[5];
        int number = 79676300;

        for (int i = 0; i < 5; i++) {
            phonearray[i] = new Telephone("03", number++);
        }

        for (int i = 0; i < 5; i++) {
            System.out.println(phonearray[i].makeFullNumber());
        }
    }
}
