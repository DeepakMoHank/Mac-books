const fileSystem = {
    "root": {
        name: "Home",
        type: "folder",
        children: ["semesters"]
    },
    "semesters": {
        name: "Semesters",
        type: "folder",
        children: ["s1", "s2", "s3", "s4"]
    },
    "s1": {
        name: "S1 (KTU 2024)",
        type: "folder",
        children: ["physics", "chemistry", "basics_civil", "basics_mech"]
    },
    "s2": {
        name: "S2 (KTU 2024)",
        type: "folder",
        children: ["physics", "chemistry", "programming_c", "eng_graphics"]
    },
    "s3": {
        name: "S3",
        type: "folder",
        children: []
    },
    "s4": {
        name: "S4",
        type: "folder",
        children: []
    },
    "physics": {
        name: "Engineering Physics A",
        type: "folder",
        children: ["mod1_physics_pdf", "mod2_physics_pdf", "physics_lecture_mp4"]
    },
    "chemistry": {
        name: "Engineering Chemistry",
        type: "folder",
        children: ["mod1_chem_pdf"]
    },
    "programming_c": {
        name: "Programming in C",
        type: "folder",
        children: ["c_notes_pdf"]
    },
    "eng_graphics": {
        name: "Engineering Graphics",
        type: "folder",
        children: []
    },
    "basics_civil": {
        name: "Basics of Civil Engg",
        type: "folder",
        children: []
    },
    "basics_mech": {
        name: "Basics of Mech Engg",
        type: "folder",
        children: []
    },
    "mod1_physics_pdf": {
        name: "Module 1 - Oscillations.pdf",
        type: "file",
        ext: "pdf"
    },
    "mod2_physics_pdf": {
        name: "Module 2 - Waves.pdf",
        type: "file",
        ext: "pdf"
    },
    "physics_lecture_mp4": {
        name: "Oscillations Lecture.mp4",
        type: "file",
        ext: "video"
    },
    "mod1_chem_pdf": {
        name: "Module 1 - Electrochemistry.pdf",
        type: "file",
        ext: "pdf"
    },
    "c_notes_pdf": {
        name: "Complete C Notes.pdf",
        type: "file",
        ext: "pdf"
    }
};
