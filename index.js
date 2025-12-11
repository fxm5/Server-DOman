import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import dotenv from "dotenv"
import bcrypt from "bcrypt"

import userModel from "./models/userModel.js"
import placeModel from "./models/placeModel.js"

const DiscoverOman_App = new express()
DiscoverOman_App.use(express.json())
DiscoverOman_App.use(cors())

dotenv.config()
  const myDb='discover_oman_db';
    const PORT=7500;
//Connection to MongoDB
try {
    //const DiscoverOman_ConnectionString = `mongodb+srv://${process.env.MONGODB_USERID}:${process.env.MONGODB_PASSWORD}@cluster0.qtfu1vd.mongodb.net/${process.env.MONGODB_DATABASE}`
  
   // mongodb+srv://admin:admin123@cluster0.qtfu1vd.mongodb.net/${myDb}
    mongoose.connect(`mongodb+srv://admin:admin123@cluster0.qtfu1vd.mongodb.net/${myDb}`);
    console.log("Database Connection Success !")
} catch (err) {
    console.log(err)
}

// Listener
DiscoverOman_App.listen(PORT, () => {
    try {
        console.log(`Discover Oman Server running at port ${PORT} ...!`)
    } catch (err) {
        console.log(err)
    }
})

// ========== USER ROUTES ==========

//Register a new user with encrypted password
DiscoverOman_App.post("/userRegister", async (req, res) => {
    try {
        const userExist = await userModel.findOne({ userEmail: req.body.email })
        if (userExist) {
            res.send("User already exist !")
        } else {
            const encryptedPassword = await bcrypt.hash(req.body.password, 10)
            const newUser = {
                fullName: req.body.fullName,
                userEmail: req.body.email,
                userPassword: encryptedPassword
            }
            await userModel.create(newUser)
            res.send("Registration Success !")
        }
    } catch (err) {
        console.log(err)
        // res.status(500).send("Server Error")
        
    }
})

//Login verification
DiscoverOman_App.post("/userLogin", async (req, res) => {
    try {
        const user = req.body.userEmail
        const userExist = await userModel.findOne({ userEmail: user })
        if (!userExist) {
            res.json({ serverMsg: "User not found !", loginStatus: false })
        } else {
            const matchPassword = await bcrypt.compare(req.body.userPassword, userExist.userPassword)
            if (!matchPassword) {
                res.json({ serverMsg: "Incorrect Password !", loginStatus: false })
            } else {
                res.json({ serverMsg: "Welcome", user: userExist })
            }
        }
    } catch (err) {
        console.log(err)
        // res.status(500).send("Server Error")
    }
})

//Change Password
DiscoverOman_App.put("/changePassword", async (req, res) => {
    try {
        const user = await userModel.findOne({ userEmail: req.body.userEmail })
        if (!user) {
            res.send("User not found !")
        } else {
            const matchPassword = await bcrypt.compare(req.body.oldPassword, user.userPassword)
            if (!matchPassword) {
                res.send("Incorrect Old Password !")
            } else {
                const encryptedPassword = await bcrypt.hash(req.body.newPassword, 10)
                await userModel.findByIdAndUpdate(user._id, { userPassword: encryptedPassword })
                res.send("Password Change Success !")
            }
        }
    } catch (err) {
        console.log(err)
        res.status(500).send("Server Error")
    }
})

// ========== PLACE ROUTES ==========

//Insert a new place
DiscoverOman_App.post("/insertPlace", async (req, res) => {
    try {
        const newPlace = {
            name: req.body.name,
            description: req.body.description,
            region: req.body.region,
            category: req.body.category,
            image: req.body.image
        }
        await placeModel.create(newPlace)
        res.send("Place Insert Success !")
    } catch (err) {
        console.log(err)
        // res.status(500).send("Server Error")
    }
})

//Show All Places
DiscoverOman_App.get("/showPlaces", async (req, res) => {
    try {
        const allPlaces = await placeModel.find().sort({ createdAt: -1 })
        res.send(allPlaces)
    } catch (err) {
        console.log(err)
        // res.status(500).send("Server Error")
    }
})

//Delete a place
DiscoverOman_App.delete("/deletePlace/:pid", async (req, res) => {
    try {
        const placeId = req.params.pid
        await placeModel.findByIdAndDelete(placeId)
        res.send("Place Delete Success !")
    } catch (err) {
        console.log(err)
        // res.status(500).send("Server Error")
    }
})

//Edit a place
DiscoverOman_App.put("/editPlace/:pid", async (req, res) => {
    try {
        const placeId = req.params.pid
        const updatePlace = await placeModel.findByIdAndUpdate(placeId, {
            name: req.body.name,
            description: req.body.description,
            region: req.body.region,
            category: req.body.category,
            image: req.body.image
        })
        if (!updatePlace) {
            res.send("Place not found !")
        } else {
            res.send("Place Update Success !")
        }
    } catch (err) {
        console.log(err)
        // res.status(500).send("Server Error")
    }
})

