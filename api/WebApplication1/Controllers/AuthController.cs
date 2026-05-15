using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebApplication1.Models;
using WebApplication1.Data;

namespace WebApplication1.Controllers;


[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    public AuthController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("signup")]
    public IActionResult SignUp(User user)
    {
        var existingUser = _context.Users
            .FirstOrDefault(x => x.Email == user.Email);

        if (existingUser != null)
        {
            return BadRequest("User already exists");
        }

        _context.Users.Add(user);

        _context.SaveChanges();

        return Ok("User created");
    }

    [HttpPost("signin")]
    public IActionResult SignIn(User loginUser)
    {
        var user = _context.Users.FirstOrDefault(x =>
            x.Email == loginUser.Email &&
            x.Password == loginUser.Password);

        if (user == null)
        {
            return Unauthorized();
        }

        return Ok(new
        {
            message = $"Welcome, {user.Username}"
        });
    }
}