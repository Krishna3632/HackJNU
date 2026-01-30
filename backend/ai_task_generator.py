"""LangChain-based task generator - ONE LLM call per notice.

CRITICAL RULES:
- Single LLM call only
- No agents, no tools, no memory classes
- Temperature = 0 for consistency
- Strict JSON output via PydanticOutputParser
"""
from langchain_core.prompts import PromptTemplate
from langchain_openai import ChatOpenAI
from langchain_core.output_parsers import PydanticOutputParser
from schema import NoticeAIResponse
import os


def generate_tasks_from_notice(notice_text: str) -> NoticeAIResponse:
    """
    Convert notice text into structured tasks using ONE LLM call.
    
    Args:
        notice_text: Cleaned text from notice PDF
        
    Returns:
        NoticeAIResponse: Validated AI output with summary and tasks
        
    Raises:
        ValueError: If LLM output fails validation
    """
    # Initialize PydanticOutputParser for strict validation
    parser = PydanticOutputParser(pydantic_object=NoticeAIResponse)
    
    # Define the prompt template
    template = """You are an execution agent for universities. Your job is to convert notices into actionable tasks.

RULES:
- Extract all actionable items from the notice
- Assign each task to: student, admin, or faculty
- Set realistic deadlines based on notice dates
- Prioritize tasks: high, medium, or low
- DO NOT explain anything
- Return ONLY valid JSON

{format_instructions}

NOTICE TEXT:
{notice_text}

OUTPUT:"""
    
    prompt = PromptTemplate(
        template=template,
        input_variables=["notice_text"],
        partial_variables={"format_instructions": parser.get_format_instructions()}
    )
    
    # Initialize ChatOpenAI with temperature=0 for consistency
    llm = ChatOpenAI(
        model_name="gpt-3.5-turbo",
        temperature=0,
        api_key=os.getenv("OPENAI_API_KEY")
    )
    
    # Create the chain (PromptTemplate -> LLM -> Parser)
    chain = prompt | llm | parser
    
    # Execute the SINGLE LLM call with retry logic
    try:
        result = chain.invoke({"notice_text": notice_text})
        return result
    except Exception as e:
        # Retry once if parsing fails
        try:
            result = chain.invoke({"notice_text": notice_text})
            return result
        except Exception as retry_error:
            raise ValueError(f"Failed to generate tasks after retry: {retry_error}")
