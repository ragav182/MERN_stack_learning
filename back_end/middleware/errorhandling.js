const errormiddleware = (err,req,res,next) => {
    let statuscode = err.statusCode || err.statuscode || 500
    if (err.name === "ValidationError" || err.name === "CastError") statuscode = 400
    if (err.code === 11000) statuscode = 409
    res.status(statuscode).json({
        success: false,
        message: err.message || "internal server error"
    })
}

module.exports = errormiddleware
