import User from "./models/User.js";
import Article from "./models/Article.js";
import bcrypt from "bcryptjs";

const seed = async () => {
  await User.deleteMany();
  await Article.deleteMany();

  const teacher = await User.create({
    name: "Teacher1",
    email: "teacher@test.com",
    password: await bcrypt.hash("123456", 10),
    role: "Teacher"
  });

  await Article.create({
    title: "Physics Basics",
    category: "Science",
    contentBlocks: [{ type: "text", value: "Newton's Laws..." }],
    createdBy: teacher._id
  });

  console.log("Seeded");
  process.exit();
};

seed();