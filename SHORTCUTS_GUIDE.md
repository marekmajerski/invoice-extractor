# macOS Shortcuts.app Guide - Invoice Extractor

This guide shows you how to create macOS Shortcuts for extracting invoice emails from Mail.app, providing a no-code alternative to the TypeScript script.

## 📱 Overview

macOS Shortcuts.app doesn't have native Mail search/filter actions, but we can use **Run AppleScript** actions to achieve the same functionality as the TypeScript version.

## 🎯 Shortcuts to Create

We'll create 3 shortcuts:

1. **Extract Invoice Emails** - Main shortcut to find and extract invoices
2. **Test Mail Connection** - Verify Mail.app access
3. **Configure Invoice Keywords** - Customize search keywords

## 🚀 Quick Setup

### Prerequisites

- macOS Monterey (12.0) or later
- Shortcuts.app (pre-installed)
- Mail.app configured with email accounts
- Automation permissions granted

### Permissions Required

1. **System Preferences** → **Security & Privacy** → **Privacy** → **Automation**
2. Enable **Shortcuts** to control **Mail**
3. Enable **Shortcuts** to control **Finder** (for saving files)

## 📋 Shortcut 1: Extract Invoice Emails

### How to Create

1. Open **Shortcuts.app**
2. Click **+** to create a new shortcut
3. Name it: **"Extract Invoice Emails"**
4. Add the following actions:

#### Action 1: Ask for Input
- **Action**: Ask for Input
- **Prompt**: "Extract invoices from which month? (YYYY-MM format, or leave blank for last month)"
- **Default Answer**: (leave blank)
- **Input Type**: Text

#### Action 2: Run AppleScript
- **Action**: Run AppleScript
- **Input**: Shortcut Input (from previous action)
- **Script**: See below

#### Action 3: Show Notification
- **Action**: Show Notification
- **Title**: "Invoice Extraction Complete"
- **Body**: Result (from AppleScript)

### AppleScript for Action 2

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

    -- Create date range
    set startDate to current date
    set year of startDate to targetYear
    set month of startDate to targetMonth
    set day of startDate to 1
    set time of startDate to 0

    set endDate to current date
    set year of endDate to targetYear
    set month of endDate to targetMonth + 1
    set day of endDate to 1
    set time of endDate to 0
    set endDate to endDate - (1 * days)

    -- Keywords to search for
    set keywords to {"invoice", "faktura", "credit memo", "credit note", "receipt", "bill", "statement", "payment", "rachunek", "paragon"}

    -- Create output directory
    set outputFolder to (path to home folder as text) & "invoices:" & targetYear & "-" & text -2 thru -1 of ("0" & targetMonth) & ":"
    tell application "Finder"
        if not (exists folder outputFolder) then
            make new folder at (path to home folder as text) & "invoices:" with properties {name:targetYear & "-" & text -2 thru -1 of ("0" & targetMonth)}
        end if
    end tell

    -- Search emails
    set matchingEmails to {}
    set emailCount to 0
    set attachmentCount to 0

    tell application "Mail"
        set allMessages to messages of inbox

        repeat with msg in allMessages
            set msgDate to date received of msg

            if msgDate ≥ startDate and msgDate ≤ endDate then
                set msgSubject to subject of msg
                set msgContent to content of msg
                set foundMatch to false

                -- Check keywords
                repeat with keyword in keywords
                    if msgSubject contains keyword or msgContent contains keyword then
                        set foundMatch to true
                        exit repeat
                    end if
                end repeat

                if foundMatch then
                    set emailCount to emailCount + 1
                    set msgSender to sender of msg
                    set msgAttachments to mail attachments of msg

                    -- Save attachments
                    if (count of msgAttachments) > 0 then
                        repeat with att in msgAttachments
                            set attName to name of att
                            set outputPath to outputFolder & attName
                            try
                                save att in (outputPath as text)
                                set attachmentCount to attachmentCount + 1
                            end try
                        end repeat
                    end if
                end if
            end if
        end repeat
    end tell

    return "Found " & emailCount & " emails with " & attachmentCount & " attachments saved to invoices/" & targetYear & "-" & text -2 thru -1 of ("0" & targetMonth)
end run
```


## 📋 Shortcut 3: Configure Invoice Keywords

### How to Create

1. Create new shortcut named **"Configure Invoice Keywords"**
2. This shortcut lets you customize which keywords to search for

### Actions

#### Action 1: Ask for Input
- **Prompt**: "Enter keywords separated by commas (e.g., invoice, bill, receipt)"
- **Default**: "invoice, faktura, credit memo, receipt, bill"

#### Action 2: Set Variable
- **Variable Name**: "Keywords"
- **Value**: Shortcut Input

#### Action 3: Show Notification
- **Title**: "Keywords Saved"
- **Body**: "Will search for: [Keywords]"

**Note**: To use custom keywords, you'll need to modify the main shortcut's AppleScript to read from a file or use a different approach.

## 🎨 Advanced: Creating Shortcuts with Better File Naming

For better file organization (like the TypeScript version), here's an enhanced AppleScript:

### Enhanced Extract Invoice Emails AppleScript

```applescript
on run {input, parameters}
    -- [Previous setup code remains the same until the "Save attachments" section]

    -- Enhanced attachment saving with better naming
    if (count of msgAttachments) > 0 then
        repeat with att in msgAttachments
            set attName to name of att

            -- Create formatted filename
            set dateStr to formatDate(msgDate)
            set senderStr to sanitizeName(msgSender)
            set subjectStr to sanitizeName(msgSubject)

            -- Build filename: DATE_SENDER_SUBJECT_FILENAME.ext
            set newFileName to dateStr & "_" & senderStr & "_" & subjectStr & "_" & attName
            set outputPath to outputFolder & newFileName

            try
                save att in (outputPath as text)
                set attachmentCount to attachmentCount + 1
            end try
        end repeat
    end if

    return "Found " & emailCount & " emails with " & attachmentCount & " attachments"
end run

-- Helper function to format date
on formatDate(theDate)
    set y to year of theDate as string
    set m to text -2 thru -1 of ("0" & (month of theDate as integer))
    set d to text -2 thru -1 of ("0" & (day of theDate as integer))
    return y & "-" & m & "-" & d
end formatDate

-- Helper function to sanitize names
on sanitizeName(theName)
    -- Remove email address part
    if theName contains "<" then
        set theName to text 1 thru ((offset of "<" in theName) - 1) of theName
    end if

    -- Replace invalid characters
    set theName to replaceText(theName, "/", "-")
    set theName to replaceText(theName, ":", "-")
    set theName to replaceText(theName, " ", "_")

    -- Limit length
    if length of theName > 50 then
        set theName to text 1 thru 50 of theName
    end if

    return theName
end sanitizeName

-- Helper function to replace text
on replaceText(theText, searchStr, replaceStr)
    set AppleScript's text item delimiters to searchStr
    set textItems to text items of theText
    set AppleScript's text item delimiters to replaceStr
    set theText to textItems as text
    set AppleScript's text item delimiters to ""
    return theText
end replaceText
```

## 🔄 Automation Options

### Option 1: Menu Bar Shortcut

1. In Shortcuts.app, right-click your shortcut
2. Select **Add to Menu Bar**
3. Access from the menu bar anytime

### Option 2: Keyboard Shortcut

1. Right-click your shortcut
2. Select **Add Keyboard Shortcut**
3. Assign a key combination (e.g., ⌘⌥I for Invoice)

### Option 3: Scheduled Automation

1. Open **Shortcuts.app**
2. Go to **Automation** tab
3. Click **+** to create new automation
4. Choose **Time of Day**
5. Set to run on the 1st of each month at 9:00 AM
6. Select **Extract Invoice Emails** shortcut

### Option 4: Quick Action in Finder

1. Right-click your shortcut
2. Select **Add to Quick Actions**
3. Access from Finder's right-click menu

## 📱 Using the Shortcuts

### Extract Invoices from Last Month

1. Open Shortcuts.app
2. Click **Extract Invoice Emails**
3. Leave the prompt blank (or press Enter)
4. Wait for completion notification

### Extract Invoices from Specific Month

1. Click **Extract Invoice Emails**
2. Enter month in format: `2026-01`
3. Wait for completion

### Test Your Setup

1. Click **Test Mail Connection**
2. Review the results
3. If all tests pass, you're ready!

## 🎯 Comparison: Shortcuts vs TypeScript

| Feature | Shortcuts.app | TypeScript Script |
|---------|---------------|-------------------|
| **Setup** | No coding required | Requires Node.js |
| **Customization** | Limited | Highly customizable |
| **Performance** | Slower (AppleScript) | Faster |
| **Debugging** | Difficult | Easy with logs |
| **Distribution** | Share .shortcut file | Share code |
| **Automation** | Built-in scheduling | Requires cron/LaunchAgent |
| **User-Friendly** | ✅ Very easy | ⚠️ Technical |
| **Flexibility** | ⚠️ Limited | ✅ Full control |

## 🐛 Troubleshooting

### Shortcut doesn't run

**Solution**:
- Check Automation permissions
- Ensure Mail.app is running
- Try running the Test Mail Connection shortcut first

### "Not authorized to send Apple events"

**Solution**:
1. System Preferences → Security & Privacy → Privacy → Automation
2. Enable Shortcuts to control Mail and Finder

### Attachments not saving

**Solution**:
- Check if `~/invoices/` folder exists
- Verify Full Disk Access for Shortcuts.app
- Try saving to Desktop first for testing

### Slow performance

**Reason**: AppleScript is slower than native code
**Solution**:
- Use the TypeScript version for large mailboxes
- Run shortcuts during off-hours
- Limit date range to reduce emails processed

## 📥 Importing Pre-built Shortcuts

### Method 1: Manual Creation
Follow the instructions above to create each shortcut manually.

### Method 2: Import from File (if available)
1. Download `.shortcut` files from the repository
2. Double-click to import into Shortcuts.app
3. Grant necessary permissions

## 🔐 Privacy & Security

- ✅ All processing happens locally
- ✅ No data sent to external servers
- ✅ Shortcuts can be reviewed before running
- ✅ Permissions can be revoked anytime

## 💡 Tips & Best Practices

1. **Test First**: Always run Test Mail Connection before extracting
2. **Start Small**: Test with one month before automating
3. **Backup**: Shortcuts don't delete emails, only copy attachments
4. **Organize**: Create separate shortcuts for different invoice types
5. **Document**: Add comments in AppleScript for future reference

## 🆘 Getting Help

- **Shortcuts Help**: Help → Shortcuts Help in Shortcuts.app
- **AppleScript Guide**: Script Editor → Help → AppleScript Language Guide
- **Community**: r/shortcuts on Reddit
- **Apple Support**: https://support.apple.com/shortcuts

## 📚 Additional Resources

- [Apple Shortcuts User Guide](https://support.apple.com/guide/shortcuts-mac/)
- [AppleScript Language Guide](https://developer.apple.com/library/archive/documentation/AppleScript/Conceptual/AppleScriptLangGuide/)
- [Mail.app AppleScript Dictionary](https://developer.apple.com/library/archive/documentation/AppleScript/Conceptual/AppleScriptLangGuide/)

---

**Ready to create your shortcuts? Open Shortcuts.app and follow the guide above!** 🎉


