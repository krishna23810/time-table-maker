const { response } = require('express');
const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.createUser = async (request, response) => {
    try {
        const { username, email , password,role } = request.body;
        console.log(username,email,password);
        const hashedPassword = await bcrypt.hash(password, 10);
                console.log("hashed password", hashedPassword);
        const user = await User.create({username, email ,password: hashedPassword , role});
        
        response.status(201).json(
            {   success : true,
                data : user,
                message: "User created successfully" });

    } catch (error) {
        response.status(500).json(
            {   success : false,
                data : "internal error",
                message:error.message
            });
    }

}

//login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }
        // Check if the email is valid
        if (!email.includes('@') || !email.includes('.')) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }
        // Check if the user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        // Check if the password is correct
        const checkPassword = await bcrypt.compare(password, user.password);
        if (!checkPassword) {
            return res.status(401).json({
                success: false,
                message: 'Invalid password'
            });
        }
        //payload for JWT
        const payload = {
            email: user.email,
            id: user._id,
            role: user.role,
        }
        console.log("payload", payload);
        // Generate JWT token
        let token = jwt.sign(payload, process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        user.token = token; // Add token to the user object
        user.lastLogin = Date.now();
        await user.save({ validateBeforeSave: false });
        user.password = undefined; // Remove password from the user object
        // Set the token in a cookie
        res.cookie('token', token, {
            httpOnly: true,
            // secure: process.env.NODE_ENV === 'production', // Use secure cookies in production

            maxAge: 1 * 24 * 60 * 60 * 1000 // 1 day
        });
        // await user.token.save();

        res.status(200).json({
            success: true,
            message: 'Login successful',
            user,
            token
        });
    } catch (error) {
        console.error("Error during login:", error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}