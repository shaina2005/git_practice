export const loginUser = (req, res) => {
  const { role, password } = req.body;

  if (
    (role === "admin" && password === "admin123") ||
    (role === "staff" && password === "staff123")
  ) {
    res.status(200).json({ success: true, message: "Login valid" });
  } else {
    res.status(401).json({ success: false, message: "Invalid user" });
  }
};
