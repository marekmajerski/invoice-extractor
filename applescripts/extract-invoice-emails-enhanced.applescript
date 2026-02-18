-- Extract Invoice Emails (Enhanced Version)
-- This script searches Mail.app for invoice-related emails and saves attachments
-- with enhanced file naming: DATE_SENDER_SUBJECT_FILENAME.ext
-- Use this in Shortcuts.app with "Run AppleScript" action
-- Input: Month in YYYY-MM format (or empty for previous month)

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
	
	-- Create output directory on Desktop
	set monthStr to text -2 thru -1 of ("0" & targetMonth)
	set outputFolder to (path to desktop folder as text) & "invoices:" & targetYear & "-" & monthStr & ":"

	tell application "Finder"
		if not (exists folder outputFolder) then
			try
				make new folder at ((path to desktop folder as text) & "invoices:") with properties {name:targetYear & "-" & monthStr}
			on error
				if not (exists folder ((path to desktop folder as text) & "invoices:")) then
					make new folder at (path to desktop folder) with properties {name:"invoices"}
				end if
				make new folder at ((path to desktop folder as text) & "invoices:") with properties {name:targetYear & "-" & monthStr}
			end try
		end if
	end tell
	
	-- Search emails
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
					
					-- Save attachments with enhanced naming
					if (count of msgAttachments) > 0 then
						repeat with att in msgAttachments
							set attName to name of att
							
							-- Create formatted filename
							set dateStr to my formatDate(msgDate)
							set senderStr to my sanitizeName(msgSender)
							set subjectStr to my sanitizeName(msgSubject)
							
							-- Build filename: DATE_SENDER_SUBJECT_FILENAME.ext
							set newFileName to dateStr & "_" & senderStr & "_" & subjectStr & "_" & attName
							set outputPath to outputFolder & newFileName
							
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
	
	return "Found " & emailCount & " emails with " & attachmentCount & " attachments saved to Desktop/invoices/" & targetYear & "-" & monthStr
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
	set theName to my replaceText(theName, "/", "-")
	set theName to my replaceText(theName, ":", "-")
	set theName to my replaceText(theName, " ", "_")
	set theName to my replaceText(theName, "?", "")
	set theName to my replaceText(theName, "*", "")
	set theName to my replaceText(theName, "|", "-")
	set theName to my replaceText(theName, "\"", "")
	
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

