const specialMsg = async() => {
  try {
    const specialMsg = ` Welcome to our blog! ,Thank you for joining our community!,
      Your comment has been posted.
        Your voice matters! Thanks for sharing your thoughts.,
      Your post has been published.
        Congratulations on publishing your post! We can't wait to read it.,
      Your profile has been updated.,
        Your profile is now up to date! Keep it fresh and engaging.`;

    return specialMsg || "Message not found.";
  } catch (error) {
    console.error("Error in specialMsg function:", error);
  }
};

export default specialMsg;
