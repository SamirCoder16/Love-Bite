import JSConfetti from "js-confetti";

const jsConfetti = new JSConfetti();

export const showConfetti = () => {
    jsConfetti.addConfetti({
        emojis: ['💖', '💘', '💝', '💗', '💕', '💞', '💓'],
        emojiSize: 50,
        confettiNumber: 100,
    })
};
