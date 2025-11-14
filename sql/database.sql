
CREATE TABLE moods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mood VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO moods (mood) VALUES ('Happy'), ('Sad'), ('Neutral');
