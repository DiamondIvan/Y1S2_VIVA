package Assignment;

import java.util.ArrayList;
import java.util.List;

public class CourseManager<T extends Course> {

    // Instance variable
    private List<T> courses;

    // create new arraylist to store courses
    public CourseManager() {
        this.courses = new ArrayList<>();
    }

    public void addCourse(T course) {
        if (course != null) {
            courses.add(course);
            System.out.println("Course added: " + course.getCourseCode());
        }
    }

    public void removeCourse(String courseCode) {
        boolean removed = false;

        // check each course one by one
        for (int i = 0; i < courses.size(); i++) {
            T currentCourse = courses.get(i);

            if (currentCourse.getCourseCode().equals(courseCode)) {
                courses.remove(i);
                removed = true;
                break; // Stop searching
            }
        }

        if (removed) {
            System.out.println("Course removed: " + courseCode);
        } else {
            System.out.println("Course not found: " + courseCode);
        }
    }

    public T getCourseWithHighestWorkload() {
        if (courses.isEmpty()) {
            return null;
        }

        T highestWorkloadCourse = courses.get(0);

        for (T course : courses) {
            if (course.calculateTotalWorkload() > highestWorkloadCourse.calculateTotalWorkload()) {
                highestWorkloadCourse = course;
            }
        }

        return highestWorkloadCourse;
    }

    public void sortCoursesByWorkload() {
        int n = courses.size();

        // Outer loop
        for (int i = 0; i < n - 1; i++) {

            // Inner loop
            for (int j = 0; j < n - i - 1; j++) {

                T course1 = courses.get(j);
                T course2 = courses.get(j + 1);

                if (course1.calculateTotalWorkload() > course2.calculateTotalWorkload()) {
                    courses.set(j, course2);
                    courses.set(j + 1, course1);
                }
            }
        }
        System.out.println("Courses sorted by workload (ascending).");
    }

    public void printAllCourses() {
        if (courses.isEmpty()) {
            System.out.println("No courses currently in the manager.");
            return;
        }

        System.out.println("\n--- All Courses ---");
        for (T course : courses) {
            course.printCourseDetails();
        }
    }
}