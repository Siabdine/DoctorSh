import { Component, OnDestroy, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Chatbot as ChatbotService } from '../../services/chat/chatbot';

interface Message {
  text: string;
  displayText?: string; // Texte affiché avec l'effet typewriter
  sender: 'user' | 'bot';
  timestamp: Date;
  isTyping?: boolean; // Indique si le message est en cours de frappe
  isComplete?: boolean; // Indique si l'animation est terminée
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './chatbot.html',
  styleUrls: ['./chatbot.css'],
  providers: [ChatbotService]
})
export class Chatbot implements OnDestroy, AfterViewChecked {
  @ViewChild('scrollMe') private scrollContainer!: ElementRef;

  messages: Message[] = [
    {
      text: 'Bonjour! Je suis votre assistant santé DoctorSh. Comment puis-je vous aider aujourd\'hui?',
      displayText: 'Bonjour! Je suis votre assistant santé DoctorSh. Comment puis-je vous aider aujourd\'hui?',
      sender: 'bot',
      timestamp: new Date(),
      isComplete: true
    }
  ];

  newMessage = '';
  isTyping = false;
  isGenerating = false; // Indique si l'IA génère une réponse
  
  quickReplies = [
    'Prendre un rendez-vous',
    'Symptômes de la grippe',
    'Horaires d\'ouverture',
    'Urgences médicales'
  ];

  private destroy$ = new Subject<void>();
  private typewriterInterval: any;
  private currentBotMessage: Message | null = null;
  private shouldAutoScroll = true;

  constructor(private chatbotService: ChatbotService) {}

  ngAfterViewChecked() {
    if (this.shouldAutoScroll) {
      this.scrollToBottom();
    }
  }

  sendMessage() {
    if (!this.newMessage.trim() || this.isGenerating) return;

    const userMessageText = this.newMessage;

    this.messages.push({
      text: userMessageText,
      displayText: userMessageText,
      sender: 'user',
      timestamp: new Date(),
      isComplete: true
    });

    this.newMessage = '';
    this.isTyping = true;
    this.isGenerating = true;
    this.shouldAutoScroll = true;

    this.chatbotService.sendMessage(userMessageText)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (botReply) => {
          this.isTyping = false;
          this.startTypewriterEffect(botReply);
        },
        error: (err) => {
          console.error('Erreur lors de l\'appel au service chatbot:', err);
          this.isTyping = false;
          this.isGenerating = false;
          this.messages.push({
            text: 'Désolé, une erreur est survenue. Veuillez réessayer plus tard.',
            displayText: 'Désolé, une erreur est survenue. Veuillez réessayer plus tard.',
            sender: 'bot',
            timestamp: new Date(),
            isComplete: true
          });
        }
      });
  }

  startTypewriterEffect(fullText: string) {
    const message: Message = {
      text: fullText,
      displayText: '',
      sender: 'bot',
      timestamp: new Date(),
      isTyping: true,
      isComplete: false
    };

    this.messages.push(message);
    this.currentBotMessage = message;

    let index = 0;
    const speed = 20; // Vitesse de frappe en ms

    this.typewriterInterval = setInterval(() => {
      if (index < fullText.length) {
        message.displayText += fullText.charAt(index);
        index++;
        this.shouldAutoScroll = true;
      } else {
        this.stopTypewriter();
      }
    }, speed);
  }

  stopTypewriter() {
    if (this.typewriterInterval) {
      clearInterval(this.typewriterInterval);
      this.typewriterInterval = null;
    }

    if (this.currentBotMessage) {
      this.currentBotMessage.displayText = this.currentBotMessage.text;
      this.currentBotMessage.isTyping = false;
      this.currentBotMessage.isComplete = true;
      this.currentBotMessage = null;
    }

    this.isGenerating = false;
  }

  stopGeneration() {
    this.stopTypewriter();
  }

  copyMessage(message: Message) {
    const textToCopy = message.text;
    navigator.clipboard.writeText(textToCopy).then(() => {
      // Feedback visuel - vous pouvez ajouter un toast notification
      console.log('Message copié!');
    }).catch(err => {
      console.error('Erreur lors de la copie:', err);
    });
  }

  sendQuickReply(reply: string) {
    this.newMessage = reply;
    this.sendMessage();
  }

  // Fonction pour détecter si le texte contient du code
  hasCodeBlock(text: string): boolean {
    return text.includes('```') || text.includes('`');
  }

  // Fonction pour parser le markdown
  parseMarkdown(text: string): string {
    if (!text) return '';

    let html = text;

    // Code blocks avec langage
    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code) => {
      const language = lang || 'plaintext';
      return `<pre class="code-block"><code class="language-${language}">${this.escapeHtml(code.trim())}</code></pre>`;
    });

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');

    // Bold
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    // Italic
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');

    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" class="text-blue-600 hover:underline">$1</a>');

    // Line breaks
    html = html.replace(/\n/g, '<br>');

    return html;
  }

  escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  private scrollToBottom(): void {
    try {
      if (this.scrollContainer) {
        this.scrollContainer.nativeElement.scrollTop = 
          this.scrollContainer.nativeElement.scrollHeight;
      }
    } catch (err) {
      console.error('Scroll error:', err);
    }
  }

  ngOnDestroy() {
    this.stopTypewriter();
    this.destroy$.next();
    this.destroy$.complete();
  }
}