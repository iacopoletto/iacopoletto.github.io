const fs = require('fs');
let content = fs.readFileSync('src/components/ThesisChapters.tsx', 'utf8');

const oldScroll = `  // Automatically track scroll reading progress inside active card
  useEffect(() => {
    const handleScroll = () => {
      if (!activeCardRef.current) return;
      const rect = activeCardRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const cardHeight = rect.height;
      const cardTop = rect.top;
      const cardBottom = rect.bottom;
      // Calculate scroll progress percentage based on how much of the card has passed above 20% of viewport
      const readThreshold = viewportHeight * 0.2;
      const scrolledPast = readThreshold - cardTop;
      let scrollPercent = 0;
      if (scrolledPast > 0) {
        scrollPercent = Math.min(
          100,
          Math.round((scrolledPast / cardHeight) * 100),
        );
      }
      
      // Step the progress by 10% to reduce excessive re-renders and localStorage writes
      let finalPercent = Math.floor(scrollPercent / 10) * 10;

      // If the bottom of the card is fully visible on the screen, mark as 100% complete
      if (cardBottom < viewportHeight) {
        finalPercent = 100;
      }

      if (finalPercent > 0) {
        setProgress((prev) => {
          const currentVal = prev[selectedChapterId] || 0;
          if (finalPercent > currentVal) {
            const nextProgress = { ...prev, [selectedChapterId]: finalPercent };
            localStorage.setItem(
              "thesis_reading_progress",
              JSON.stringify(nextProgress),
            );
            window.dispatchEvent(new CustomEvent("thesisProgressUpdated"));
            return nextProgress;
          }
          return prev;
        });
      }
    };`;

const newScroll = `  // Automatically track scroll reading progress inside active card
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!activeCardRef.current) {
            ticking = false;
            return;
          }
          const rect = activeCardRef.current.getBoundingClientRect();
          const viewportHeight = window.innerHeight;
          const cardHeight = rect.height;
          const cardTop = rect.top;
          const cardBottom = rect.bottom;
          // Calculate scroll progress percentage based on how much of the card has passed above 20% of viewport
          const readThreshold = viewportHeight * 0.2;
          const scrolledPast = readThreshold - cardTop;
          let scrollPercent = 0;
          if (scrolledPast > 0) {
            scrollPercent = Math.min(
              100,
              Math.round((scrolledPast / cardHeight) * 100),
            );
          }
          
          // Step the progress by 10% to reduce excessive re-renders and localStorage writes
          let finalPercent = Math.floor(scrollPercent / 10) * 10;

          // If the bottom of the card is fully visible on the screen, mark as 100% complete
          if (cardBottom < viewportHeight) {
            finalPercent = 100;
          }

          if (finalPercent > 0) {
            setProgress((prev) => {
              const currentVal = prev[selectedChapterId] || 0;
              if (finalPercent > currentVal) {
                const nextProgress = { ...prev, [selectedChapterId]: finalPercent };
                localStorage.setItem(
                  "thesis_reading_progress",
                  JSON.stringify(nextProgress),
                );
                window.dispatchEvent(new CustomEvent("thesisProgressUpdated"));
                return nextProgress;
              }
              return prev;
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    };`;

content = content.replace(oldScroll, newScroll);
fs.writeFileSync('src/components/ThesisChapters.tsx', content);
