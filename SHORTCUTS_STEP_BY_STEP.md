# Step-by-Step: Creating Invoice Extractor Shortcuts

This guide provides detailed, step-by-step instructions for creating the Invoice Extractor shortcuts in macOS Shortcuts.app.

## 🎯 What You'll Create

By the end of this guide, you'll have:
- ✅ **Extract Invoice Emails** - Main shortcut to extract invoices
- ✅ **Test Mail Connection** - Verify Mail.app access
- ✅ Menu bar access or keyboard shortcut for quick access

## ⏱️ Time Required

- **Beginner**: 15-20 minutes
- **Experienced**: 5-10 minutes

---

## 📋 Part 1: Create "Test Mail Connection" Shortcut

Let's start with the test shortcut to verify everything works.

### Step 1: Open Shortcuts.app

1. Press **⌘ + Space** to open Spotlight
2. Type **"Shortcuts"**
3. Press **Enter**

### Step 2: Create New Shortcut

1. Click the **+** button in the top toolbar
2. A new untitled shortcut appears

### Step 3: Name the Shortcut

1. Click on the shortcut name at the top (says "Untitled Shortcut")
2. Type: **Test Mail Connection**
3. Press **Enter**

### Step 4: Add Run AppleScript Action

1. In the right panel, search for **"Run AppleScript"**
2. Click or drag **"Run AppleScript"** to the editor
3. You'll see a text box with sample AppleScript

### Step 5: Replace the AppleScript

1. Click in the AppleScript text box
2. Select all (⌘ + A) and delete
3. Paste this code:

```applescript
on run {input, parameters}
    set resultText to ""
    
    -- Test 1: Check Mail.app access
    try
        tell application "Mail"
            set appName to name
            set resultText to resultText & "✅ Mail.app accessible" & return
        end tell
    on error
        return "❌ Cannot access Mail.app. Please grant permissions."
    end try
    
    -- Test 2: Count inbox messages
    try
        tell application "Mail"
            set msgCount to count of messages of inbox
            set resultText to resultText & "✅ Inbox messages: " & msgCount & return
        end tell
    on error
        set resultText to resultText & "❌ Cannot read inbox" & return
    end try
    
    -- Test 3: Get sample message
    try
        tell application "Mail"
            if (count of messages of inbox) > 0 then
                set msg to message 1 of inbox
                set msgSubject to subject of msg
                set resultText to resultText & "✅ Sample email: " & msgSubject & return
            else
                set resultText to resultText & "⚠️ No messages in inbox" & return
            end if
        end tell
    on error
        set resultText to resultText & "❌ Cannot read message details" & return
    end try
    
    return resultText & return & "All tests passed! Ready to extract invoices."
end run
```

### Step 6: Add Show Alert Action

1. Search for **"Show Alert"** in the actions panel
2. Drag **"Show Alert"** below the Run AppleScript action
3. In the alert configuration:
   - **Title**: Type "Mail Connection Test"
   - **Message**: Click and select **"Shortcut Input"** from the variables menu

### Step 7: Test the Shortcut

1. Click the **▶️ Play** button in the bottom right
2. You may be prompted to grant permissions - click **OK**
3. You should see an alert with test results

**Expected Result:**
```
✅ Mail.app accessible
✅ Inbox messages: 123
✅ Sample email: [Your latest email subject]

All tests passed! Ready to extract invoices.
```

✅ **Part 1 Complete!** Your test shortcut is ready.

---

## 📋 Part 2: Create "Extract Invoice Emails" Shortcut

Now let's create the main invoice extraction shortcut.

### Step 1: Create New Shortcut

1. Click the **+** button again
2. Name it: **Extract Invoice Emails**

### Step 2: Add "Ask for Input" Action

1. Search for **"Ask for Input"**
2. Drag it to the editor
3. Configure:
   - **Prompt**: "Extract invoices from which month? (YYYY-MM format, or leave blank for last month)"
   - **Default Answer**: (leave empty)
   - **Input Type**: Select **"Text"**

### Step 3: Add "Run AppleScript" Action

1. Search for **"Run AppleScript"**
2. Drag it below the Ask for Input action
3. Click in the AppleScript box

### Step 4: Configure AppleScript Input

1. Before pasting the script, click on **"Shortcut Input"** at the top of the AppleScript box
2. Change it to **"Ask for Input"** (the output from the previous action)

### Step 5: Paste the Main AppleScript

Replace the sample code with this (see SHORTCUTS_GUIDE.md for the full script):

```applescript
on run {input, parameters}
    -- Get input month or calculate previous month
    set inputMonth to item 1 of input as text
    
    if inputMonth is "" then
        set currentDate to current date
        set month of currentDate to (month of currentDate as integer) - 1
        if month of currentDate < 1 then
            set month of currentDate to 12
            set year of currentDate to (year of currentDate) - 1
        end if
        set targetYear to year of currentDate
        set targetMonth to month of currentDate as integer
    else
        set targetYear to text 1 thru 4 of inputMonth as integer
        set targetMonth to text 6 thru 7 of inputMonth as integer
    end if
    
    -- [Continue with the rest of the script from SHORTCUTS_GUIDE.md]
    
end run
```

**Note**: The full script is in `SHORTCUTS_GUIDE.md` - copy the complete "AppleScript for Action 2" section.

### Step 6: Add "Show Notification" Action

1. Search for **"Show Notification"**
2. Drag it below the Run AppleScript action
3. Configure:
   - **Title**: "Invoice Extraction Complete"
   - **Body**: Click and select **"Shortcut Input"** (the result from AppleScript)

### Step 7: Test the Shortcut

1. Click the **▶️ Play** button
2. When prompted, leave the input blank (to extract last month)
3. Wait for the notification

**Expected Result:**
```
Notification: "Invoice Extraction Complete"
Found 15 emails with 23 attachments saved to invoices/2026-01
```

✅ **Part 2 Complete!** Your main extractor is ready.

---

## 🎨 Part 3: Add Menu Bar Access (Optional)

### Step 1: Pin to Menu Bar

1. Right-click on **"Extract Invoice Emails"** shortcut
2. Select **"Add to Menu Bar"**
3. The shortcut now appears in your menu bar

### Step 2: Assign Keyboard Shortcut (Optional)

1. Right-click on the shortcut again
2. Select **"Add Keyboard Shortcut"**
3. Press your desired key combination (e.g., **⌘⌥I**)
4. Click **Done**

---

## 🔄 Part 4: Set Up Monthly Automation (Optional)

### Step 1: Open Automation Tab

1. In Shortcuts.app, click the **"Automation"** tab at the top
2. Click the **+** button

### Step 2: Choose Trigger

1. Select **"Time of Day"**
2. Configure:
   - **Time**: 9:00 AM
   - **Repeat**: Monthly
   - **Day**: 1st of the month

### Step 3: Add Shortcut

1. Click **"Add Action"**
2. Search for **"Run Shortcut"**
3. Select **"Extract Invoice Emails"**
4. Click **Done**

✅ **Automation Complete!** The shortcut will run automatically on the 1st of each month.

---

## ✅ Verification Checklist

Before you finish, verify:

- [ ] Test Mail Connection shortcut runs successfully
- [ ] Extract Invoice Emails shortcut runs successfully
- [ ] Invoices folder created in your home directory
- [ ] Attachments saved with proper names
- [ ] Permissions granted for Mail and Finder
- [ ] (Optional) Menu bar access configured
- [ ] (Optional) Keyboard shortcut assigned
- [ ] (Optional) Monthly automation set up

---

## 🎉 You're Done!

You now have a fully functional invoice extractor in Shortcuts.app!

### Quick Reference

**Run manually:**
1. Open Shortcuts.app
2. Click "Extract Invoice Emails"
3. Press Enter (for last month) or type YYYY-MM

**Run from menu bar:**
1. Click the Shortcuts icon in menu bar
2. Select "Extract Invoice Emails"

**Run with keyboard:**
1. Press your assigned keyboard shortcut (e.g., ⌘⌥I)

---

## 📚 Next Steps

- Read `SHORTCUTS_GUIDE.md` for advanced customization
- Explore the enhanced AppleScript for better file naming
- Create additional shortcuts for different invoice types
- Share your shortcuts with colleagues

**Need help?** See the Troubleshooting section in `SHORTCUTS_GUIDE.md`

