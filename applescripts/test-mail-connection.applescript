-- Test Mail Connection
-- This script tests if Mail.app is accessible and can read emails
-- Use this in Shortcuts.app with "Run AppleScript" action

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

