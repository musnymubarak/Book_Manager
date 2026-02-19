using Microsoft.AspNetCore.Mvc;
using BookApp.Models;

namespace BookApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookController : ControllerBase
    {
        private static List<Book> books = new List<Book>
        {
            new Book
            {
                Id = 1,
                Title = "Clean Code",
                Author = "Robert C. Martin",
                Isbn = "123456",
                PublicationDate = new DateTime(2008,1,1)
            },
            new Book
            {
                Id = 2,
                Title = "The Pragmatic Programmer",
                Author = "Andrew Hunt",
                Isbn = "654321",
                PublicationDate = new DateTime(1999,10,20)
            }
        };

        private static int _nextId = 3;

        // GET /api/Book
        [HttpGet]
        public IActionResult GetBooks()
        {
            return Ok(books);
        }

        // POST /api/Book
        [HttpPost]
        public IActionResult CreateBook([FromBody] Book book)
        {
            book.Id = _nextId++;
            books.Add(book);
            return CreatedAtAction(nameof(GetBooks), new { id = book.Id }, book);
        }

        // PUT /api/Book/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateBook(int id, [FromBody] Book updated)
        {
            var book = books.FirstOrDefault(b => b.Id == id);
            if (book == null) return NotFound();

            book.Title = updated.Title;
            book.Author = updated.Author;
            book.Isbn = updated.Isbn;
            book.PublicationDate = updated.PublicationDate;

            return Ok(book);
        }

        // DELETE /api/Book/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteBook(int id)
        {
            var book = books.FirstOrDefault(b => b.Id == id);
            if (book == null) return NotFound();

            books.Remove(book);
            return NoContent();
        }
    }
}
