def generate_advice(category, emotion):

    advice = {

        "Career": [
            "Improve DSA skills",
            "Build real-world projects",
            "Practice interviews"
        ],

        "Mental Health": [
            "Follow a daily routine",
            "Exercise regularly",
            "Speak with trusted people"
        ],

        "Education": [
            "Create a study timetable",
            "Practice previous papers",
            "Use active recall"
        ],

        "Relationship": [
            "Communicate clearly",
            "Avoid assumptions",
            "Respect boundaries"
        ]
    }

    return advice.get(
        category,
        ["Focus on solving one problem at a time"]
    )