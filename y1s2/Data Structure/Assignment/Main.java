package Assignment;

public class Main {
    public static void main(String[] args) {
        LectureCourse lec1 = new LectureCourse("WIA1002", "Data Structure", "Dr. Narsimlu Kemsaran", 2);
        LectureCourse lec2 = new LectureCourse("WIA1006", "Machine Learning", "Dr. Nurul", 4);
        LabCourse lab1 = new LabCourse("WIL1003", "Data Structure Lab", "Dr. Narsimlu Kemsaran", 2, 1);
        LabCourse lab2 = new LabCourse("WIL1006", "Machine Learning Lab", "Dr. Nurul", 4, 2);
        LabCourse lab3 = new LabCourse("WIL1007", "Advanced Data Structure", "Dr. Nurul", 3, 2);

        CourseManager<Course> manager = new CourseManager<>();

        System.out.println("\n--- STEP 3: Adding Courses to Manager ---");

        manager.addCourse(lec1);
        manager.addCourse(lec2);
        manager.addCourse(lab1);
        manager.addCourse(lab2);
        manager.addCourse(lab3);

        System.out.println("\n--- STEP 4: Course with Highest Workload ---");

        Course hardestCourse = manager.getCourseWithHighestWorkload();
        if (hardestCourse != null) {
            System.out.println("The course with the highest workload is:");
            hardestCourse.printCourseDetails();
        }

        System.out.println("\n--- STEP 5: Sorting and Printing All ---");

        manager.sortCoursesByWorkload();
        manager.printAllCourses();

        System.out.println("\n--- STEP 6: Removing a Course ---");

        manager.removeCourse("WIA1002");
        manager.removeCourse("WIL1007");

        System.out.println("\nConfirming removal by printing all remaining courses:");
        manager.printAllCourses();
    }
}