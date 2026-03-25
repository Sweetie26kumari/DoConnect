using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Domain.Entities
{
    public class Question
    {
        public int Id { get; set; }

        public string Title { get; set; }
        public string Description { get; set; }

        public int UserId { get; set; }

        public bool IsApproved { get; set; } = false;

        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;

        // Navigation Properties
        public User User { get; set; }
        public ICollection<Answer> Answers { get; set; }
        public ICollection<Image> Images { get; set; }
    }
}
