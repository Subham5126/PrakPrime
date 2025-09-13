// REGISTER (SignUp)
router.post("/register", async (req, res) => {
  try {
    const { name, password } = req.body;

    // Check if user already exists
    const existingUser = await LogInCollection.findOne({ name });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Create new user
    const newUser = new LogInCollection({ name, password });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
