import express from 'express'
import jwt from 'jsonwebtoken';
import model from '../schema/userschema.js';

export const signup=(req, res) => {
    const {name,email,password}=req.body
    const newUser = new model({ name, email, password });
    try{
    newUser.save()

    res.status(201).json(newUser)
    }
    catch(err){
    console.log(err);
    }
};

export const signin=async (req, res) =>{
    const { email, password } = req.body;
    try {
  // Find the user by email
  const user = await model.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: 'User not found' });
  }
  if (user.password !== password) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  // If the credentials are valid, send a success message or user data
  res.status(200).json({ message: 'Login successful', token, user });
} catch (err) {
  res.status(500).json({ message: 'Server error', error: err.message });
}

}