using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Domain.Entities
{
    public class Image
    {
        public int Id { get; set; }

        public string ImagePath { get; set; }

        public int? QuestionId { get; set; }
        public int? AnswerId { get; set; }

        // Navigation Properties
        public Question Question { get; set; }
        public Answer Answer { get; set; }
    }
}
