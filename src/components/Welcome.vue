<template>
    <div>
      <span class="wel fade-l">
        <h2 :style="{ fontSize: fontSize + 'px' }" :class="textFadeClass">{{ welcomeText }}</h2>
  <p>- #iWFBL -<br><br><a href="#about" @click.prevent="scrollToAbout" aria-label="Scroll to About">&darr;</a></p>
      </span>
    </div>
  </template>
  
  <script>
  const LANGUAGES = [
    "Welcome", "Kaabo", "Karibu", "Akwaaba", "Talofa", "Molweni",
    "Fáilte", "Mauya", "Bienvenue", "Amari", "Yîb griñ", "Tukulor",
    "مرحبا", "أهلاً وسهلاً", "Dumela","Sawubona", "Hoezit", "Fàilte", "Ia orana",
    "Kushe", "Welkom", "Sawubona", "Talofa", "مرحبا", "Welcome"
  ];

  export default {
    data() {
      return {
        originalFontSize: 10, // Original font size
        maxFontSize: 56, // Maximum font size, capped for long words
        fontSize: 10, // Initial font size
        welcomeText: "Welcome", // Initial welcome text
        scrollingDirection: null, // Track scrolling direction: 'up', 'down', or null
        scrollEnabled: false, // Track whether default scroll behavior is enabled
        animationFinished: false, // Track whether initial animation has finished
        textFadeClass: 'fade-in', // Class to manage text fade-in and fade-out
        sizeInterval: null,
        textInterval: null,
      };
    },
    mounted() {
      const element = this.$el.querySelector('.fade-l');
      element.style.transform = 'translateX(0)';
      element.style.opacity = '1';
      this.computeMaxFontSize();
      window.addEventListener('resize', this.onResize);
      // Start the animation
      this.animateFontSize();
    },
    beforeUnmount() {
      window.removeEventListener('resize', this.onResize);
      clearInterval(this.sizeInterval);
      clearInterval(this.textInterval);
    },
    methods: {
      computeMaxFontSize() {
        // Space Mono is wide (~0.62em per glyph); fit the longest greeting on screen
        const longest = Math.max(...LANGUAGES.map((word) => word.length));
        const width = window.innerWidth || 1200;
        const fit = Math.floor((width * 0.82) / (longest * 0.62));
        this.maxFontSize = Math.min(56, Math.max(26, fit));
      },
      onResize() {
        this.computeMaxFontSize();
        if (this.fontSize > this.maxFontSize) this.fontSize = this.maxFontSize;
      },
      animateFontSize() {
        // Animate font size increase from original to max size
        this.sizeInterval = setInterval(() => {
          if (this.fontSize < this.maxFontSize) {
            this.fontSize = Math.min(this.maxFontSize, this.fontSize + 5);
          } else {
            clearInterval(this.sizeInterval);
            // Once animation finishes, change welcome text
            this.changeWelcomeText();
          }
        }, 50); // Adjust interval as needed for smoother animation
      },
      changeWelcomeText() {
        let currentIndex = 0;

        const changeText = () => {
          this.textFadeClass = 'fade-out';

          setTimeout(() => {
            currentIndex = (currentIndex + 1) % LANGUAGES.length;
            this.welcomeText = LANGUAGES[currentIndex];
            this.textFadeClass = 'fade-in';
          }, 500); // Time for fade-out effect to complete
        };

        this.textInterval = setInterval(changeText, 1200); // Adjust interval as needed for text changes
      },
      scrollToAbout() {
        const target = document.getElementById('about');
        if (target && typeof target.scrollIntoView === 'function') {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (target) {
          window.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
        }
      }
    }
  };
  </script>
  
  <style scoped>
  
  .wel {
    font-family: 'Space Grotesk', sans-serif;
    text-align: center;
    margin-top: 20px;
    height: 100vh;
    overflow: hidden;
  }

  .wel h2 {
    font-family: 'Space Mono', monospace;
    font-weight: 400;
  }
  
  .fade-l {
    transform: translateX(-100%);
  }
  
  .fade-in {
    opacity: 1;
  }
  
  .fade-out {
    opacity: 0;
    transform: translateY(100%);
    transition: opacity 0.5s ease-out, transform 0.5s ease-out;
  }
  
  .wel p {
    font-size: 1.5rem;
    margin-top: 20px;
  }

  a {
    text-decoration: none;
    color: white;
  }

  
  
  /* mobile view */
  @media (max-width: 768px) {
    .wel p {
      font-size: 1.2rem;
    }
  }
  </style>
  