$base = 'http://localhost:5000'

try {
    Write-Output "== REGISTER =="
    $regBody = @{ name = 'Manual User'; email = "manual+$(Get-Random)@example.com"; password = 'password123' } | ConvertTo-Json
    $reg = Invoke-RestMethod -Method Post -Uri "$base/api/users" -ContentType 'application/json' -Body $regBody
    $reg | ConvertTo-Json -Depth 10 | Write-Output

    Write-Output "== LOGIN =="
    $loginBody = @{ email = $reg.email; password = 'password123' } | ConvertTo-Json
    $login = Invoke-RestMethod -Method Post -Uri "$base/api/users/login" -ContentType 'application/json' -Body $loginBody
    $login | ConvertTo-Json -Depth 10 | Write-Output

    $token = $login.token
    if (-not $token) { throw "No token received" }
    $headers = @{ Authorization = "Bearer $token" }

    Write-Output "== CREATE TASK =="
    $taskBody = @{ text = 'Manual task created via script' } | ConvertTo-Json
    $create = Invoke-RestMethod -Method Post -Uri "$base/api/tasks" -Headers $headers -ContentType 'application/json' -Body $taskBody
    $create | ConvertTo-Json -Depth 10 | Write-Output

    Write-Output "== LIST TASKS =="
    $list = Invoke-RestMethod -Method Get -Uri "$base/api/tasks" -Headers $headers
    $list | ConvertTo-Json -Depth 10 | Write-Output

    if ($list -and $list.Count -gt 0) {
        $id = $list[0]._id
        Write-Output "== UPDATE TASK =="
        $updBody = @{ completed = $true } | ConvertTo-Json
        $upd = Invoke-RestMethod -Method Put -Uri "$base/api/tasks/$id" -Headers $headers -ContentType 'application/json' -Body $updBody
        $upd | ConvertTo-Json -Depth 10 | Write-Output

        Write-Output "== DELETE TASK =="
        $del = Invoke-RestMethod -Method Delete -Uri "$base/api/tasks/$id" -Headers $headers
        $del | ConvertTo-Json -Depth 10 | Write-Output
    }

    Write-Output "== ME =="
    $me = Invoke-RestMethod -Method Get -Uri "$base/api/users/me" -Headers $headers
    $me | ConvertTo-Json -Depth 10 | Write-Output

} catch {
    Write-Output "ERROR: $($_ | Out-String)"
    exit 1
}

exit 0
