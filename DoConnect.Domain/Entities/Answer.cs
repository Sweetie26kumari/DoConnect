using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Domain.Entities
{
    public class Answer
    {
        public int Id { get; set; }

        public string AnswerText { get; set; }

        public int QuestionId { get; set; }
        public int UserId { get; set; }

        public bool IsApproved { get; set; } = false;

        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;

        // Navigation Properties
        public Question Question { get; set; }
        public User User { get; set; }
        public ICollection<Image> Images { get; set; }
    }
}
