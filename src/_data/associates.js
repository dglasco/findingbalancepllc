/* The LPC Associates, one object per person. This is the only place any of
   their details live: the roster table, the roster cards, each associate's own
   page and the fee ranges quoted elsewhere are all built from here, so a fee
   can only be wrong in one place.

   Display strings and numbers are kept apart on purpose. `fee` and `feeTable`
   are what a reader sees; `feeIndividual`, `feeCouples` and `feeSlidingFrom`
   are what associateStats.js adds up into the published ranges. null means the
   person has not given us that number, which is different from zero.

   The `bio` text is each associate's own, supplied by them and reproduced as
   written. Paragraph breaks are "</p><p>" because the template emits the text
   inside a paragraph. Nobody's words are rewritten here: these are other
   people's professional reputations and each one approves their own page. */

export default [
  {
    "slug": "nica-ayala",
    "glance": "Adults 25 to 55: anxiety, stress, relationships, identity, nature-based work",
    "feeTable": "$100",
    "summary": "Works with individual adults roughly 25 to 55 who feel drained or overwhelmed, want change without knowing the shape of it, or hold values that differ from the people around them. Curious and warm, with the client setting the direction. Describes herself as sex-positive, shame-free about addiction, and an LGBTQIA+ ally, and offers nature-based sessions. Pronouns she/her.",
    "feeIndividual": 100,
    "feeCouples": null,
    "feeSlidingFrom": 70,
    "name": "Nica Ayala, M.A.",
    "credential": "LPC Associate",
    "pronouns": "she/her",
    "fee": "$100 per 50-minute session",
    "sliding": "Limited places at $70",
    "consult": "Free 15-minute consultation",
    "sees": "Individual adults, ages 25 to 55",
    "focus": [
      "Anxiety and stress",
      "Interpersonal relationships",
      "Family issues",
      "Social functioning",
      "Personal growth and coping skills",
      "Identity",
      "Nature therapy"
    ],
    "approach": "Curious about who her clients are and convinced of their inherent value, with a relaxed, trust-based space the client leads.",
    "email": "NicaAyala1986@gmail.com",
    "phone": "(737) 242-0882",
    "website": "",
    "photo": "nica-ayala.jpg",
    "photoW": 727,
    "photoH": 1024,
    "bio": "Hi! My name is Nica and I work with individual adults, ages 25-55.</p><p>You are looking for happiness and purpose but you are feeling drained and overwhelmed. You want to change but maybe you don’t know how to make that happen or even where to start.</p><p>You are having difficulty figuring out where you belong. Your values and aspirations don’t align with what you see other people doing. You might need help identifying unmet needs or maybe you feel like you need to break away from things that no longer resonate with you.</p><p>You feel like you don’t have a space to discuss the difficult aspects of your life. You don’t want to be judged or feel like a burden, but you don’t want to feel isolated and alone either. You’re looking to strengthen your ability to communicate and connect with other people.</p><p>I invite you to take up space.</p><p>I approach therapy with genuine curiosity about who my clients are and a belief in their inherent value. I try to create a relaxed and trust-based space where my clients can guide the way to explore anything they want. I am sex-positive, weirdo-friendly, shame-free towards addiction, and an LGBTQIA+ ally.</p><p>Ask me about nature-based therapy and how it’s used in the healing process!"
  },
  {
    "slug": "natasha-mahesh",
    "glance": "Adult children of dysfunctional families, attachment patterns, self-worth, boundaries",
    "feeTable": "$130, or $150 couples and family",
    "summary": "Works with adult children of dysfunctional families, including people who grew up with neglect or abuse, on anxious and avoidant attachment patterns, self-worth and boundaries. Also sees couples and families. Her framing: healing is the end of conflict with yourself.",
    "feeIndividual": 130,
    "feeCouples": 150,
    "feeSlidingFrom": 100,
    "name": "Natasha Mahesh",
    "credential": "LPC Associate",
    "pronouns": "",
    "fee": "$130 per 50-minute session, or $150 for couples and family",
    "sliding": "Limited places from $100",
    "consult": "Free 15-minute consultation call",
    "sees": "Adults, couples and families. Clients are both men and women.",
    "focus": [
      "Anxiety and depression",
      "Strained relationships and isolation",
      "Anxious and avoidant attachment",
      "Inner child healing",
      "Self-worth and boundaries"
    ],
    "approach": "Guides adult children from dysfunctional families, starting from self-worth rather than technique, on the view that healthier boundaries grow out of it.",
    "email": "natasha.cmhc@gmail.com",
    "phone": "(510) 877-0898",
    "website": "natashasholisticcounseling.com",
    "photo": "natasha-mahesh.jpg",
    "photoW": 683,
    "photoH": 1024,
    "bio": "Are you grappling with anxiety, depression, strained relationships, or an overwhelming sense of isolation? If so, you’ve arrived at the right place. I specialize in guiding adult children from dysfunctional families on a transformative journey. Clients often come into therapy carrying the weight of years of self-doubt, depression, and an overwhelming sense of being trapped.</p><p>Together, we’ll embark on a dedicated path to dismantle those negative self-images, piece by piece. Through our work, you’ll unearth the intrinsic worth that has always resided within you, buried beneath layers of self-criticism. My philosophy centers on the belief that true worth isn’t found in endless striving, but in embracing one’s authentic self. I help clients make sense of their past, fostering self-compassion for the coping mechanisms they’ve developed along the way. Together, we create a safe space for self-awareness and self-acceptance.</p><p>One of the most valuable shifts I’ve witnessed in my clients is the realization of their own inherent worth, not tied to external achievements. Through inner child healing, we validate their past experiences and cultivate a deeper understanding of the “why” behind their behaviors. From this place of self-awareness and self-compassion, we harness their existing strengths and resources to collaboratively identify solutions and set meaningful goals.</p><p>What sets my therapy practice apart is my genuine empathy and curiosity about my clients’ worldviews. They often describe feeling truly heard, understood, and validated during our sessions. Many of my clients come from backgrounds of neglect or abuse, where love felt conditional, leading to a belief that they must constantly prove their worth. We begin the journey to healthier boundaries by first nurturing self-worth.</p><p>I specialize in working with individuals who struggle with anxious or avoidant attachment styles, which can lead to interpersonal conflicts. By addressing the root of these attachment wounds, we pave the way for healthier, more fulfilling relationships.</p><p>My clients are both men and women, and I’m committed to providing a professional, compassionate, and empathetic space for their healing journey. Let’s embark on this journey of self-discovery and healing together."
  },
  {
    "slug": "sheila-singh",
    "glance": "Identity, belonging and cultural stress, anxiety, grief, trauma. Individuals and couples.",
    "feeTable": "$145, or $165 couples",
    "summary": "Works with individuals and couples on identity, belonging and cultural stress, anxiety, grief, exhaustion, family strain, and trauma both complex and single-event. A first-generation Indian American therapist who works with clients balancing family expectations against their own path. Culturally responsive and trauma-informed, combining Somatic Experiencing, parts work and attachment-based approaches, shaped by more than twenty years practicing and teaching yoga and meditation. In person in Austin and by telehealth across Texas.",
    "feeIndividual": 145,
    "feeCouples": 165,
    "feeSlidingFrom": 75,
    "name": "Sheila Singh",
    "credential": "LPC Associate",
    "pronouns": "",
    "fee": "$145 per 50-minute session, or $165 for couples",
    "sliding": "Places at $75",
    "consult": "Free 15-minute consultation call",
    "sees": "Individuals and couples at any stage of adulthood. In person in Austin, or by telehealth throughout Texas.",
    "focus": [
      "Cultural stress, identity and belonging",
      "Anxiety",
      "Grief and sadness",
      "Relationships, family and community",
      "Trauma, complex or single-event"
    ],
    "approach": "Culturally responsive and trauma-informed, integrating Somatic Experiencing®, parts work and attachment-based approaches.",
    "email": "sheila@beaconcounselingatx.com",
    "phone": "(512) 537-3352",
    "website": "sheilasingh.com",
    "photo": "sheila-singh.jpg",
    "photoW": 644,
    "photoH": 1024,
    "bio": "Seeking therapy isn’t easy. It takes courage to ask for support, and I hold this with great care. You may feel isolated or uncertain about who you are and where you belong. At times, your cultural background may feel at odds with the dominant culture. Other times, anxiety, grief, or sadness may take hold. Relationships — within your family or community — can feel complicated and heavy. Whatever brings you here, I welcome you exactly as you are and hold your experience with compassion and regard. Together, we can gently explore the layers of your experience and how the intersection of your identities has shaped you.</p><p>I am a first-generation, South Asian (Indian American) therapist providing counseling in-person in Austin and via telehealth throughout Texas. As the daughter of immigrants, I understand the weight of cultural stress — the tension between honoring your family’s values and finding your own way in the world. You may notice yourself shifting across different parts of your life, constantly adapting to fit in, and feeling the fatigue that comes with it. Early experiences or relationships may have left you feeling a little off balance, easily stirred, or not quite at home in yourself. In our work together, we’ll bring gentle attention and curiosity to your experience, creating space for more ease, clarity, and self-understanding.</p><p>I work with individuals and couples, from all walks of life, at any stage of adulthood who want to understand how their experiences have shaped them and to explore identity, belonging, and connection. Whether you’re feeling weighed down by anxiety, grief, or exhaustion, or you’re overwhelmed by relationships in your life, I’ll support you in being and becoming more authentically yourself.</p><p>Before becoming a therapist, I spent over 20 years practicing and teaching yoga and meditation, which deepened my belief in the connection between body, mind, and heart — and the power of presence. I recognize that our bodies hold information and wisdom that words alone cannot capture. I work from a culturally responsive, trauma-informed lens, integrating Somatic Experiencing®, parts work, and attachment-based approaches to support you in a way that feels safe and accessible. As we explore what matters most in session, we may slow down to notice the sensations and cues your body offers. Over time, this process allows your full story to be known, insight to emerge, and vitality to return.</p><p>I work from a person-centered lens, holding your experience with dignity and care. You will have the opportunity to inform how therapy will most benefit you. Sometimes that means you need me to offer more direction, and other times you’ll have a sense of where we need to go. My style is warm, relational, and collaborative. I value the relationship between us as a meaningful part of healing – a place where we can experience shared trust and connection.</p><p>I believe that where there is pain, there is also the potential for healing and growth. I hold those places with tenderness, and trust that there will be a time when clarity, resilience, and hope also come into view.</p><p>Outside of my work, I’m a lifelong learner, a mother to two daughters I adore, and someone who enjoys the outdoors — running along Lady Bird Lake, hiking a favorite trail, or sharing conversation with a friend over a good cup of coffee."
  },
  {
    "slug": "emmy-laursen",
    "glance": "Mindfulness, parts work, somatic exploration, psychedelic integration",
    "feeTable": "Ask in the consult",
    "summary": "M.Ed. in Clinical Mental Health Counseling from Adams State University, with an undergraduate degree in Studio Art from UT Austin and practicum and internship hours through Capital Area Counseling. Combines parts work with mindfulness and somatic exploration, and works with psychedelic integration. Her view is that therapy is less about fixing than about making a safe place to explore what the body already knows, with the client as the guide.",
    "feeIndividual": null,
    "feeCouples": null,
    "feeSlidingFrom": null,
    "name": "Emmy Laursen",
    "credential": "LPC Associate",
    "pronouns": "",
    "fee": "Ask in the consult",
    "sliding": "Ask in the consult",
    "consult": "Free consultation",
    "sees": "Adults",
    "focus": [
      "Mindfulness",
      "Internal Family Systems",
      "Somatic exploration",
      "Psychedelics and integration"
    ],
    "approach": "An artist as well as a counselor, treating therapy as a place to explore the language of the body rather than something to be fixed.",
    "email": "",
    "phone": "",
    "website": "facingeasttherapy.com",
    "photo": "emmy-laursen.jpg",
    "photoW": 1024,
    "photoH": 1024,
    "bio": "I’m Emmy – I’m an artist and licensed professional counselor associate, often finding ways the two overlap in intuition, connection, and imagination. My undergraduate degree is in Studio Art from The University of Texas at Austin, and I hold a Master’s of Education in Clinical Mental Health Counseling from Adams State University. I completed my practicum and internship hours through Capital Area Counseling. My focus and training include mindfulness, internal family systems, psychedelics and integration, and somatic exploration.</p><p>I believe that therapy isn’t about fixing or healing but creating a safe environment in the presence of another nervous system to explore the wisdom and language of your body and to integrate lived experiences. As the client, you carry the natural longing for healing on your own, therefore you are the guide. Together, we will work to build trust and a relationship that can support inner transformation. More often than not, the patterns and coping skills that are enacted outside of therapy come up in session – these are moments to observe and act out our dynamics. I will bring compassionate attention to these moments in the here and now.</p><p>Combining parts work and mindfulness, we will bring attention to the language of your body. Through learning the way your body speaks to you, we can develop a relationship with it for resilience-building, capacity-expanding, and compassion. In the end, my hope is to support you in developing a compassionate and deeper relationship with yourself."
  },
  {
    // Placeholder entry: Patrick has joined and his details are still to come.
    // The templates read `placeholder` and show a short notice instead of the
    // fee line and the bio; everything else here is a neutral stand-in so the
    // computed ranges and the schema ignore him until the numbers exist.
    "slug": "patrick-carrig",
    "placeholder": true,
    "glance": "Details coming soon",
    "feeTable": "Coming soon",
    "summary": "Patrick has joined the practice as an LPC Associate. His fees, focus and contact details are coming soon.",
    "feeIndividual": null,
    "feeCouples": null,
    "feeSlidingFrom": null,
    "name": "Patrick Carrig",
    "credential": "LPC Associate",
    "pronouns": "",
    "fee": "Coming soon",
    "sliding": "Coming soon",
    "consult": "Free consultation",
    "sees": "Details coming soon",
    "focus": [],
    "approach": "Patrick Carrig has joined the practice as an LPC Associate under Reem's supervision. His details are coming soon.",
    "email": "",
    "phone": "",
    "website": "",
    "photo": "patrick-carrig.svg",
    "photoW": 600,
    "photoH": 800,
    "bio": ""
  }
];
