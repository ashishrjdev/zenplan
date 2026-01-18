import { useState, useEffect, useRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Placeholder from '@tiptap/extension-placeholder'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../contexts/AuthContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import DatePicker from '../components/DatePicker'
import './DashboardPage.css'

export default function DashboardPage() {
  const today = new Date()
  const { currentUser } = useAuth()
  const [currentDate, setCurrentDate] = useState(today) // For displaying current view
  const [selectedDate, setSelectedDate] = useState(today) // The actual selected date (persists across navigation)
  const [wordCount, setWordCount] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [saveStatus, setSaveStatus] = useState('Saved just now')
  const [isLoading, setIsLoading] = useState(true)
  const saveTimeoutRef = useRef(null)
  const isInitialLoadRef = useRef(true)

  // Format date as YYYY-MM-DD for Firestore document ID
  const formatDateKey = (date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  // Load content from Firestore for selected date
  const loadContent = async (date) => {
    if (!currentUser || !editor) return

    try {
      setIsLoading(true)
      const dateKey = formatDateKey(date)
      const planDocRef = doc(db, 'users', currentUser.uid, 'plans', dateKey)
      const planDoc = await getDoc(planDocRef)

      if (planDoc.exists()) {
        const data = planDoc.data()
        editor.commands.setContent(data.content || '')
      } else {
        editor.commands.setContent('')
      }
    } catch (error) {
      console.error('Error loading content:', error)
    } finally {
      setIsLoading(false)
      isInitialLoadRef.current = false
    }
  }

  // Save content to Firestore with debouncing
  const saveContent = async (content) => {
    if (!currentUser || !editor) return

    // Clear previous timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
    }

    // Set new timeout for debounced save
    saveTimeoutRef.current = setTimeout(async () => {
      try {
        const dateKey = formatDateKey(selectedDate)
        const planDocRef = doc(db, 'users', currentUser.uid, 'plans', dateKey)
        
        await setDoc(planDocRef, {
          content: content,
          date: dateKey,
          updatedAt: new Date().toISOString(),
          createdAt: new Date().toISOString()
        }, { merge: true })

        const now = new Date()
        const timeStr = now.toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit',
          hour12: true 
        })
        setSaveStatus(`Saved at ${timeStr}`)
      } catch (error) {
        console.error('Error saving content:', error)
        setSaveStatus('Error saving')
      }
    }, 1000) // Wait 1 second after last edit
  }
  
  // Tiptap editor setup
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4],
        },
      }),
      TaskList.configure({
        HTMLAttributes: {
          class: 'task-list',
        },
      }),
      TaskItem.configure({
        nested: true,
        HTMLAttributes: {
          class: 'task-item',
        },
      }),
      Placeholder.configure({
        placeholder: 'Start writing your plan for today... Use / for commands.',
      }),
    ],
    content: '',
    editorProps: {
      attributes: {
        class: 'rich-text-editor',
      },
    },
    onUpdate: ({ editor }) => {
      // Update word and character count on content change
      const text = editor.getText()
      // Count words: split by whitespace and filter out empty strings
      const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).filter(word => word.length > 0).length
      // Count characters: total character count (including spaces)
      const characters = text.length
      setWordCount(words)
      setCharCount(characters)

      // Save content to Firestore (debounced)
      if (!isInitialLoadRef.current) {
        const htmlContent = editor.getHTML()
        saveContent(htmlContent)
        setSaveStatus('Saving...')
      }
    },
    onCreate: ({ editor }) => {
      // Initialize word and character count on creation
      const text = editor.getText()
      // Count words: split by whitespace and filter out empty strings
      const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).filter(word => word.length > 0).length
      // Count characters: total character count (including spaces)
      const characters = text.length
      setWordCount(words)
      setCharCount(characters)
    },
  })

  // Load content when selectedDate changes
  useEffect(() => {
    if (editor && currentUser) {
      loadContent(selectedDate)
    }
  }, [selectedDate, editor, currentUser])

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
    }
  }, [])

  // Generate week days based on current date
  const getWeekDays = (date) => {
    const weekDays = []
    const startOfWeek = new Date(date)
    const day = startOfWeek.getDay()
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1) // Adjust to Monday as first day
    startOfWeek.setDate(diff)
    
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const dayNamesShort = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
    
    for (let i = 0; i < 7; i++) {
      const currentDay = new Date(startOfWeek)
      currentDay.setDate(startOfWeek.getDate() + i)
      // Check if this day matches the selected date (comparing year, month, and day)
      const isSelected = currentDay.getFullYear() === selectedDate.getFullYear() &&
                        currentDay.getMonth() === selectedDate.getMonth() &&
                        currentDay.getDate() === selectedDate.getDate()
      weekDays.push({
        day: dayNames[i],
        dayShort: dayNamesShort[i],
        date: currentDay.getDate().toString(),
        value: currentDay.getDate().toString(),
        fullDate: new Date(currentDay),
        isSelected: isSelected
      })
    }
    return weekDays
  }

  const [weekDays, setWeekDays] = useState(getWeekDays(today))
  
  // Update week days when currentDate or selectedDate changes to reflect the correct active state
  useEffect(() => {
    const weekDaysData = getWeekDays(currentDate)
    setWeekDays(weekDaysData)
  }, [currentDate, selectedDate])



  // Tiptap editor toolbar handlers
  const handleFormatH1 = (e) => {
    e.preventDefault()
    editor?.chain().focus().toggleHeading({ level: 1 }).run()
  }

  const handleFormatH2 = (e) => {
    e.preventDefault()
    editor?.chain().focus().toggleHeading({ level: 2 }).run()
  }

  const handleFormatH3 = (e) => {
    e.preventDefault()
    editor?.chain().focus().toggleHeading({ level: 3 }).run()
  }

  const handleFormatH4 = (e) => {
    e.preventDefault()
    editor?.chain().focus().toggleHeading({ level: 4 }).run()
  }

  const handleFormatParagraph = (e) => {
    e.preventDefault()
    editor?.chain().focus().setParagraph().run()
  }

  const handleFormatBold = (e) => {
    e.preventDefault()
    editor?.chain().focus().toggleBold().run()
  }

  const handleFormatItalic = (e) => {
    e.preventDefault()
    editor?.chain().focus().toggleItalic().run()
  }

  const handleFormatBulletList = (e) => {
    e.preventDefault()
    editor?.chain().focus().toggleBulletList().run()
  }

  const handleFormatOrderedList = (e) => {
    e.preventDefault()
    editor?.chain().focus().toggleOrderedList().run()
  }

  const handleFormatTaskList = (e) => {
    e.preventDefault()
    editor?.chain().focus().toggleTaskList().run()
  }

  const handleDateChange = (date) => {
    setSelectedDate(date)
    setCurrentDate(date)
  }

  const navigateWeek = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setDate(currentDate.getDate() + (direction * 7))
    setCurrentDate(newDate)
    // Don't update selectedDate - keep the originally selected date
    // Week days will update automatically via useEffect
  }

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(currentDate.getMonth() + direction)
    setCurrentDate(newDate)
    // Don't update selectedDate - keep the originally selected date
    // Week days will update automatically via useEffect
  }

  return (
    <div className="dashboard-page">
      <Navbar variant="dashboard" />

      <main className="dashboard-main">
        <div className="month-header">
          <div className="month-selector">
            <button 
              className="icon-button-small"
              onClick={() => navigateMonth(-1)}
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <h3 className="month-title">
              {new Date(currentDate.getFullYear(), currentDate.getMonth()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h3>
            <button 
              className="icon-button-small"
              onClick={() => navigateMonth(1)}
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
            <DatePicker
              variant="modal"
              value={selectedDate}
              onChange={handleDateChange}
            />
          </div>
          
          <div className="week-navigation">
            <button 
              className="week-nav-button"
              onClick={() => navigateWeek(-1)}
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            {weekDays.map((item) => {
              return (
                <label 
                  key={`${item.fullDate.getFullYear()}-${item.fullDate.getMonth()}-${item.fullDate.getDate()}`}
                  className={`week-day ${item.isSelected ? 'active' : ''} ${['Sat', 'Sun'].includes(item.day) ? 'weekend' : ''}`}
                >
                  <span className="day-label">
                    <span className="day-label-full">{item.day}</span>
                    <span className="day-label-short">{item.dayShort}</span>
                  </span>
                  <span className="day-number">{item.date}</span>
                  <input 
                    className="week-radio" 
                    name="week-nav" 
                    type="radio" 
                    value={item.value}
                    checked={item.isSelected}
                    onChange={() => {
                      setSelectedDate(item.fullDate)
                      setCurrentDate(item.fullDate)
                    }}
                  />
                </label>
              )
            })}
            <button 
              className="week-nav-button"
              onClick={() => navigateWeek(1)}
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>

        <h1 className="day-title">
          {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
        </h1>
        
        <div className="save-status">
          <span className="material-symbols-outlined">cloud_done</span>
          <span>{saveStatus}</span>
        </div>

        <div className="editor-card">
          <div className="editor-toolbar" id="editor-toolbar">
            <div className="toolbar-left">
              <button 
                className="toolbar-button" 
                title="Heading 1"
                onClick={handleFormatH1}
                type="button"
              >
                <span className="material-symbols-outlined">format_h1</span>
              </button>
              <button 
                className="toolbar-button" 
                title="Heading 2"
                onClick={handleFormatH2}
                type="button"
              >
                <span className="material-symbols-outlined">format_h2</span>
              </button>
              <button 
                className="toolbar-button" 
                title="Heading 3"
                onClick={handleFormatH3}
                type="button"
              >
                <span className="material-symbols-outlined">format_h3</span>
              </button>
              <button 
                className="toolbar-button" 
                title="Heading 4"
                onClick={handleFormatH4}
                type="button"
              >
                <span className="material-symbols-outlined">format_h4</span>
              </button>
              <button 
                className="toolbar-button" 
                title="Paragraph"
                onClick={handleFormatParagraph}
                type="button"
              >
                <span className="material-symbols-outlined">text_fields</span>
              </button>
              <div className="toolbar-divider"></div>
              <button 
                className="toolbar-button" 
                title="Bold"
                onClick={handleFormatBold}
                type="button"
              >
                <span className="material-symbols-outlined">format_bold</span>
              </button>
              <button 
                className="toolbar-button" 
                title="Italic"
                onClick={handleFormatItalic}
                type="button"
              >
                <span className="material-symbols-outlined">format_italic</span>
              </button>
              <div className="toolbar-divider"></div>
              <button 
                className="toolbar-button" 
                title="Bullet List"
                onClick={handleFormatBulletList}
                type="button"
              >
                <span className="material-symbols-outlined">format_list_bulleted</span>
              </button>
              <button 
                className="toolbar-button" 
                title="Ordered List"
                onClick={handleFormatOrderedList}
                type="button"
              >
                <span className="material-symbols-outlined">format_list_numbered</span>
              </button>
              <button 
                className="toolbar-button" 
                title="Task List"
                onClick={handleFormatTaskList}
                type="button"
              >
                <span className="material-symbols-outlined">checklist</span>
              </button>
            </div>
            <div className="toolbar-right">
              <button className="share-button" type="button">
                <span className="material-symbols-outlined">share</span>
                <span className="share-button-text">Share</span>
              </button>
            </div>
          </div>

          <div className="editor-content">
            <div className="editor-textarea-wrapper">
              {editor && <EditorContent editor={editor} />}
            </div>
          </div>

          <div className="editor-footer">
            <div className="editor-stats">
              <span>{wordCount} words</span>
              <span>{charCount} characters</span>
            </div>
            <div className="editor-actions">
              <button className="footer-icon-button">
                <span className="material-symbols-outlined">history</span>
              </button>
              <button className="footer-icon-button">
                <span className="material-symbols-outlined">info</span>
              </button>
            </div>
          </div>
        </div>

        <div className="action-buttons">
          <button className="action-button">
            <span className="material-symbols-outlined">auto_awesome</span>
            AI Summary
          </button>
          <button className="action-button">
            <span className="material-symbols-outlined">file_download</span>
            Export PDF
          </button>
        </div>
      </main>

      <Footer variant="dashboard" />
    </div>
  )
}
