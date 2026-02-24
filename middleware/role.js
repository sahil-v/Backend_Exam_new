module.exports = (...roles)=>
{
    return(req,res,next) =>
    {
        if(!roles.includes(req.user.role))
        {
            return print("not role found")
        }
    }
}