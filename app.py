import streamlit as st
import google.generativeai as genai
import os
import json
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)

# Page Config
st.set_page_config(
    page_title="OpenClaw Agent OS",
    page_icon="🤖",
    layout="wide",
    initial_sidebar_state="expanded",
)

# Custom CSS for "Crafted" look
st.markdown("""
    <style>
    .stApp {
        background-color: #F8F9FA;
    }
    .tier-card {
        background-color: white;
        padding: 2rem;
        border-radius: 1.5rem;
        border: 1px solid rgba(0,0,0,0.05);
        margin-bottom: 1rem;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }
    .status-online { color: #10b981; font-weight: bold; }
    .status-busy { color: #f59e0b; font-weight: bold; }
    .status-offline { color: #ef4444; font-weight: bold; }
    .pattern-card {
        background-color: #ffffff;
        padding: 1.5rem;
        border-radius: 1rem;
        border-left: 5px solid #000;
        margin-bottom: 1rem;
    }
    .skill-badge {
        background-color: #e0f2fe;
        color: #0369a1;
        padding: 0.2rem 0.6rem;
        border-radius: 9999px;
        font-size: 0.75rem;
        font-weight: bold;
        margin-right: 0.5rem;
    }
    </style>
    """, unsafe_allow_complete_html=True)

# Sidebar Navigation
st.sidebar.title("🛠️ OpenClaw")
st.sidebar.caption("Agent Management System")
st.sidebar.divider()

view = st.sidebar.radio(
    "Navigation",
    ["Workforce", "Integrations", "Agent Lab", "Security", "Delegation (tmux)"],
    index=0
)

st.sidebar.divider()
st.sidebar.info("NanoClaw v1.2 Active")

# Data
TIERS = {
    "Bronze": {
        "title": "Junior Assistant",
        "price": "$0/mo",
        "status": "ONLINE",
        "desc": "Perfect for quick tasks and basic research.",
        "model": "gemini-1.5-flash"
    },
    "Silver": {
        "title": "Senior Analyst",
        "price": "$49/mo",
        "status": "ONLINE",
        "desc": "Advanced reasoning with real-time search.",
        "model": "gemini-1.5-pro"
    },
    "Gold": {
        "title": "Creative Director",
        "price": "$199/mo",
        "status": "BUSY",
        "desc": "Elite strategy and image generation.",
        "model": "gemini-1.5-pro"
    },
    "Platinum": {
        "title": "Executive Partner",
        "price": "$299/mo",
        "status": "ONLINE",
        "desc": "Unrivaled intelligence for enterprise scale.",
        "model": "gemini-1.5-pro"
    }
}

if view == "Workforce":
    st.title("💼 AI Workforce")
    st.caption("Select an employee tier to interact with")
    
    cols = st.columns(4)
    for i, (name, data) in enumerate(TIERS.items()):
        with cols[i]:
            st.markdown(f"""
                <div class="tier-card">
                    <h3>{name}</h3>
                    <p><strong>{data['title']}</strong></p>
                    <p>{data['price']}</p>
                    <p class="status-{data['status'].lower()}">● {data['status']}</p>
                    <p style="font-size: 0.8rem; color: gray;">{data['desc']}</p>
                </div>
            """, unsafe_allow_complete_html=True)
            if st.button(f"Hire {name}", key=name):
                st.session_state.selected_tier = name
                st.success(f"Connected to {name} AI")

    st.divider()
    
    # Chat Interface
    if "selected_tier" in st.session_state:
        tier_name = st.session_state.selected_tier
        st.subheader(f"💬 Chatting with {tier_name} ({TIERS[tier_name]['title']})")
        
        if "messages" not in st.session_state:
            st.session_state.messages = []

        for message in st.session_state.messages:
            with st.chat_message(message["role"]):
                st.markdown(message["content"])

        if prompt := st.chat_input("How can I help you today?"):
            st.session_state.messages.append({"role": "user", "content": prompt})
            with st.chat_message("user"):
                st.markdown(prompt)

            with st.chat_message("assistant"):
                if not api_key:
                    st.error("Please set your GEMINI_API_KEY in secrets.")
                else:
                    try:
                        model = genai.GenerativeModel(TIERS[tier_name]['model'])
                        response = model.generate_content(prompt)
                        st.markdown(response.text)
                        st.session_state.messages.append({"role": "assistant", "content": response.text})
                    except Exception as e:
                        st.error(f"Error: {str(e)}")

elif view == "Integrations":
    st.title("🔗 Workspace Integrations")
    st.info("Connect your AI Employee to real-world productivity tools.")
    
    col1, col2, col3 = st.columns(3)
    col1.metric("Gmail", "Disconnected", delta_color="off")
    col2.metric("Calendar", "Disconnected", delta_color="off")
    col3.metric("Drive", "Disconnected", delta_color="off")
    
    st.write("### Messaging Channels")
    st.markdown("""
    Connect your agent to WhatsApp or Telegram for free.
    """)
    
    tab1, tab2 = st.tabs(["Telegram", "WhatsApp"])
    
    with tab1:
        st.write("#### Telegram Setup")
        st.markdown("""
        1. Message **@BotFather** on Telegram.
        2. Use `/newbot` to create your agent.
        3. Copy the **API Token**.
        4. Set `TELEGRAM_BOT_TOKEN` in your environment.
        """)
        
    with tab2:
        st.write("#### WhatsApp Setup")
        st.markdown("""
        1. Create a free **Twilio** account.
        2. Activate the **WhatsApp Sandbox**.
        3. Configure your webhook to point to your app's `/api/whatsapp`.
        """)

elif view == "Agent Lab":
    st.title("🧪 Agent Architecture Lab")
    
    st.write("### The 6 Universal Agent Patterns")
    patterns = {
        "Reflection": "The agent reviews its own work to improve quality and catch errors.",
        "Tool Use": "The agent interacts with external APIs and systems to perform actions.",
        "Planning": "Breaking down complex goals into a sequence of actionable steps.",
        "Multi-Agent": "Multiple specialized agents collaborating to solve a problem.",
        "Memory": "Maintaining context and learning from past interactions.",
        "Dynamic Routing": "Directing tasks to the most appropriate model or skill."
    }
    
    cols = st.columns(2)
    for i, (p, desc) in enumerate(patterns.items()):
        with cols[i % 2]:
            st.markdown(f"""
                <div class="pattern-card">
                    <h4>{p}</h4>
                    <p style="font-size: 0.9rem; color: #666;">{desc}</p>
                </div>
            """, unsafe_allow_complete_html=True)
            
    st.divider()
    
    st.write("### Compound Workflows")
    st.markdown("""
    Real-world productivity isn't just one prompt. It's a composition of patterns:
    1. **Ingest:** Connect to Gmail/Drive to gather context.
    2. **Process:** Use Reflection and Tool Use to draft responses.
    3. **Execute:** Finalize actions with human-in-the-loop approval.
    """)
    
    st.write("### Architecture Mapping")
    st.markdown("""
    OpenClaw's architecture can be mapped to any other agent framework (LangChain, AutoGPT, CrewAI) in minutes:
    - **Orchestrator** = The Brain
    - **Executor** = The Body
    - **Context** = The Memory
    - **Interface** = The Tool
    """)

elif view == "Security":
    st.title("🛡️ Security & Isolation")
    
    st.write("### Body + Brain Architecture")
    st.markdown("""
    The fundamental architecture of secure agents. The **Brain** (the LLM) is decoupled from the **Body** (the execution environment).
    
    - **Brain:** Handles reasoning, planning, and decision making. Never has direct shell access.
    - **Body:** The transient container where code is executed. Destroyed after every task.
    """)
    
    st.write("### Container Isolation")
    st.markdown("""
    NanoClaw uses container isolation to address OpenClaw's security vulnerabilities:
    - **Transient Environments:** Fresh container for every task.
    - **Network Sandboxing:** Restricted outbound access.
    - **Resource Quotas:** Limits on CPU/Memory usage.
    """)
    
    st.divider()
    
    st.write("### Unsolved Problems")
    st.markdown("""
    While OpenClaw proved agents can work, several hard problems remain:
    - **Long-term Coherence** in multi-day tasks.
    - **Recursive Self-Improvement** safety bounds.
    - **Cross-domain Tool Discovery** without manual mapping.
    - **Verifiable Execution** in non-deterministic environments.
    """)

elif view == "Delegation (tmux)":
    st.title("📟 Real Delegation: Claude Code + tmux")
    
    st.markdown("""
    Set up real delegation from your AI Employee to **Claude Code** via **tmux**. 
    This allows your agent to spawn long-running terminal sessions that you can verify and interact with.
    """)
    
    st.code("""
# 1. Start a new delegation session
tmux new-session -d -s agent-task 'claude-code'

# 2. The agent performs tasks (research, file organization, etc.)

# 3. Verify the work at any time
tmux attach-session -t agent-task
    """, language="bash")
    
    st.write("### Why tmux?")
    st.markdown("""
    - **Persistence:** Tasks continue even if the agent disconnects.
    - **Human-in-the-loop:** You can attach to the session and see exactly what the agent is doing.
    - **Verification:** Real-time audit trail of all commands executed.
    """)
    
    st.divider()
    
    st.write("### Agent Skills & MCP")
    st.markdown("""
    Model Context Protocol (MCP) allows for **portable vertical intelligence**. 
    Skills like 'Legal Analyst' or 'DevOps Engineer' can be moved between any agent framework securely.
    """)
    
    st.markdown("""
    <span class="skill-badge">Legal Analyst</span>
    <span class="skill-badge">Medical Scribe</span>
    <span class="skill-badge">DevOps Eng</span>
    <span class="skill-badge">Research Asst</span>
    """, unsafe_allow_complete_html=True)
