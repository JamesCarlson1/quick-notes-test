package com.example.backend;

import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "http://localhost:4200")
public class NoteController {
    public record Note(String text, boolean important) {}

    private final List<Note> notes = new ArrayList<>(List.of(
        new Note("Backend connected!", true)
    ));

    @GetMapping
    public List<Note> getNotes() {
        return notes;
    }

    @PostMapping
    public Note addNote(@RequestBody Note newNote) {
        notes.add(newNote);
        return newNote;
    }
}
