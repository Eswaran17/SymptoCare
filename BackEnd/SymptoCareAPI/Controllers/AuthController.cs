using MySql.Data.MySqlClient;
using SymptoCareAPI.Models;
using System;
using System.Configuration;
using System.Web.Http;
using System.Web.Http.Cors;

namespace SymptoCareAPI.Controllers
{
    [EnableCors(origins: "*", headers: "*", methods: "*")]
    public class AuthController : ApiController
    {
        string connStr = ConfigurationManager.ConnectionStrings["MySqlConnection"].ConnectionString;

        
        [HttpPost]
        [Route("api/auth/signup")]
        public IHttpActionResult Signup(User user)
        {
            using (MySqlConnection con = new MySqlConnection(connStr))
            {
                con.Open();

                
                string checkQuery = "SELECT COUNT(*) FROM users WHERE email=@email";
                MySqlCommand checkCmd = new MySqlCommand(checkQuery, con);
                checkCmd.Parameters.AddWithValue("@email", user.Email);

                int exists = Convert.ToInt32(checkCmd.ExecuteScalar());

                if (exists > 0)
                {
                    return BadRequest("Email already exists");
                }

                
                string query = "INSERT INTO users(name,email,password) VALUES(@name,@email,@password)";
                MySqlCommand cmd = new MySqlCommand(query, con);

                cmd.Parameters.AddWithValue("@name", user.Name);
                cmd.Parameters.AddWithValue("@email", user.Email);
                cmd.Parameters.AddWithValue("@password", user.Password);

                cmd.ExecuteNonQuery();
            }

            return Ok(new { message = "User Registered Successfully" });
        }

        
        [HttpPost]
        [Route("api/auth/login")]
        public IHttpActionResult Login(User user)
        {
            using (MySqlConnection con = new MySqlConnection(connStr))
            {
                con.Open();

                string query = "SELECT name FROM users WHERE email=@email AND password=@password";
                MySqlCommand cmd = new MySqlCommand(query, con);

                cmd.Parameters.AddWithValue("@email", user.Email);
                cmd.Parameters.AddWithValue("@password", user.Password);

                var result = cmd.ExecuteScalar();

                if (result != null)
                {
                    return Ok(new
                    {
                        name = result.ToString()  
                    });
                }
                else
                {
                    return BadRequest("Invalid Credentials");
                }
            }
        }
    }
}


