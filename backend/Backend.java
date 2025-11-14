
import java.util.HashMap;
import java.util.Map;

public class Backend {

    private Map<String, String> moodData = new HashMap<>();

    public String saveMood(String mood) {
        moodData.put("today", mood);
        return "Mood saved successfully: " + mood;
    }

    public String getMood() {
        return moodData.getOrDefault("today", "No mood data found");
    }
    public static void main(String[] args) {
        Backend backend = new Backend();
                System.out.println(backend.saveMood("Happy"));
        System.out.println(backend.getMood());
    }
}
