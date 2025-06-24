import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserService } from "../services/userService";

export class UserController {
  private userService;
  constructor() {
    this.userService = new UserService();
  }

  public register = async (req: Request, res: Response) => {
    const { email, firstName, lastName, password, role } = req.body;
    try {
      const existingUser = await this.userService.findOneBy({ email });
      if (existingUser)
        return res.status(400).json({ message: "User already exists" });

      const hashedPassword = await bcrypt.hash(password, 10);

      await this.userService.create({
        email,
        firstName,
        lastName,
        password: hashedPassword,
        role,
      });

      res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  public login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
      const user = await this.userService.findOneBy({ email });

      if (!user) return res.status(404).json({ message: "User not found" });

      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid)
        return res.status(401).json({ message: "Invalid password" });

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" }
      );

      res.status(200).json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Login error: ", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  public getUserProfile = async (req: Request, res: Response) => {
    const userId = req.user?.id;
    try {
      if (typeof userId !== "number" || !userId) {
        return res.status(400).json({ message: "Invalid user ID" });
      }

      const user = await this.userService.findOneBy({ id: userId });
      if (!user) return res.status(404).json({ message: "User not found" });

      res.status(200).json(user);
    } catch (error) {
      console.error("Get user profile error: ", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  /*
  public updateCourierLocation = async (req: Request, res: Response) => {
    const courierId = req.user?.id;
    const { latitude, longitude } = req.body;

    try {
      if (typeof courierId !== "number") {
        return res.status(400).json({ message: "Invalid courier ID" });
      }

      const courier = await this.userService.findOneBy({ id: courierId });
      if (!courier) return res.status(404).json({ message: "Courier not found" });

      courier.latitude = latitude;
      courier.longitude = longitude;

      await this.userService.update(courierId, {
        latitude,
        longitude,
      });

      res.status(200).json({ message: "Courier location updated successfully" });
    } catch (error) {
      console.error("Courier location update error: ", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }
    */
}
