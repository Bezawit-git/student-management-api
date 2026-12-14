
const logger = (req, res, next) => {
    const currentTime = new Date().toISOString();

    console.log(
        `[${currentTime}] ${req.method} ${req.originalUrl}`
    );

    next();
};

module.exports = logger;




/*Understanding the code
- req: Contains information about the incoming request.
- res: Used to send a response.
- next(): Passes control to the next middleware or route handler.
- req.method: Shows GET, POST, PUT, PATCH, or DELETE.
- req.originalUrl: Shows the requested endpoint.
- console.log(): Prints request information in the terminal. */