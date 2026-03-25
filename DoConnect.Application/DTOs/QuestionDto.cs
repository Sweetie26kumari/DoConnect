using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.DTOs
{
    public class QuestionDto
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string Username { get; set; }
        public DateTime CreatedDate { get; set; }
    }
}
